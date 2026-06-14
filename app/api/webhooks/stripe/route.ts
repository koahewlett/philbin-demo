import { NextResponse } from "next/server";
import { getStripe } from "@/lib/stripe";
import { createServiceSupabaseClient } from "@/lib/supabaseServer";

export async function POST(request: Request) {
  const stripe = getStripe();
  const signature = request.headers.get("stripe-signature");
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!signature || !secret) return NextResponse.json({ error: "Webhook not configured" }, { status: 400 });
  let event;
  try { event = stripe.webhooks.constructEvent(await request.text(), signature, secret); } catch { return NextResponse.json({ error: "Invalid signature" }, { status: 400 }); }
  const supabase = createServiceSupabaseClient();
  if (event.type === "checkout.session.completed") {
    const session = event.data.object as any;
    const orderId = session.metadata?.order_id;
    if (orderId) {
      await supabase.from("orders").update({ status: "paid", stripe_checkout_session_id: session.id, stripe_payment_intent_id: session.payment_intent }).eq("id", orderId);
      const { data: items } = await supabase.from("order_items").select("product_id,quantity").eq("order_id", orderId);
      for (const item of items || []) {
        const { data: product } = await supabase.from("products").select("stock_quantity").eq("id", item.product_id).single();
        if (product) await supabase.from("products").update({ stock_quantity: Math.max(0, product.stock_quantity - item.quantity) }).eq("id", item.product_id);
      }
    }
  }
  if (event.type === "checkout.session.expired") { const session = event.data.object as any; if (session.metadata?.order_id) await supabase.from("orders").update({ status: "expired" }).eq("id", session.metadata.order_id); }
  if (event.type === "payment_intent.payment_failed") { const intent = event.data.object as any; await supabase.from("orders").update({ status: "payment_failed" }).eq("stripe_payment_intent_id", intent.id); }
  return NextResponse.json({ received: true });
}
