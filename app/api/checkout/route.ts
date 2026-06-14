import { NextResponse } from "next/server";
import { checkoutSchema } from "@/lib/validators";
import { createServiceSupabaseClient } from "@/lib/supabaseServer";
import { getStripe } from "@/lib/stripe";
import { siteUrl } from "@/lib/utils";

export async function POST(request: Request) {
  const parsed = checkoutSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid checkout details." }, { status: 400 });
  const { customerName, customerEmail, shippingAddress, items } = parsed.data;
  const supabase = createServiceSupabaseClient();
  const ids = items.map((i) => i.productId);
  const { data: products, error: productError } = await supabase.from("products").select("*").in("id", ids).eq("is_active", true);
  if (productError || !products || products.length !== ids.length) return NextResponse.json({ error: "One or more products are unavailable." }, { status: 400 });

  let lines;
  try {
    lines = items.map((item) => {
      const product = products.find((p) => p.id === item.productId);
      if (!product) throw new Error("Missing product");
      if (product.stock_quantity < item.quantity) throw new Error(`${product.name} has limited stock.`);
      return { item, product, total: product.price * item.quantity };
    });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Invalid cart." }, { status: 400 });
  }
  const subtotal = lines.reduce((sum, l) => sum + l.total, 0);
  const shipping = subtotal > 5000 ? 0 : 599;
  const tax = Math.round(subtotal * 0.0825);
  const total = subtotal + shipping + tax;

  const { data: order, error: orderError } = await supabase.from("orders").insert({ customer_email: customerEmail, customer_name: customerName, shipping_address: shippingAddress, subtotal, shipping, tax, total, status: "pending" }).select("id").single();
  if (orderError || !order) return NextResponse.json({ error: "Could not create order." }, { status: 500 });
  const orderItems = lines.map(({ item, product }) => ({ order_id: order.id, product_id: product.id, product_name: product.name, quantity: item.quantity, unit_price: product.price, total_price: product.price * item.quantity }));
  const { error: itemsError } = await supabase.from("order_items").insert(orderItems);
  if (itemsError) return NextResponse.json({ error: "Could not save order items." }, { status: 500 });

  const stripe = getStripe();
  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    customer_email: customerEmail,
    success_url: `${siteUrl()}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${siteUrl()}/checkout/cancel`,
    metadata: { order_id: order.id },
    shipping_options: [{ shipping_rate_data: { type: "fixed_amount", fixed_amount: { amount: shipping, currency: "usd" }, display_name: shipping === 0 ? "Free shipping" : "Standard shipping" } }],
    line_items: [
      ...lines.map(({ product, item }) => ({ quantity: item.quantity, price_data: { currency: "usd", unit_amount: product.price, product_data: { name: product.name, description: product.short_description || undefined, images: [] } } })),
      ...(tax > 0 ? [{ quantity: 1, price_data: { currency: "usd", unit_amount: tax, product_data: { name: "Estimated tax" } } }] : [])
    ]
  });
  await supabase.from("orders").update({ stripe_checkout_session_id: session.id }).eq("id", order.id);
  return NextResponse.json({ url: session.url });
}
