"use client";
import { CartItemRow } from "@/components/cart/CartItemRow";
import { OrderSummary } from "@/components/cart/OrderSummary";
import { ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { cartTotals, useCartStore } from "@/lib/cartStore";
export default function CartPage() { const items = useCartStore((s) => s.items); const totals = cartTotals(items); if (!items.length) return <section className="mx-auto max-w-5xl px-4 py-12"><EmptyState title="Your cart is empty" message="Add food, treats, or toys to build your next restock." /></section>; return <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"><h1 className="text-4xl font-black">Cart</h1><div className="mt-8 grid gap-8 lg:grid-cols-[1fr_380px]"><div className="space-y-4">{items.map((item) => <CartItemRow key={item.productId} item={item} />)}</div><aside><OrderSummary {...totals} /><ButtonLink href="/checkout" className="mt-4 w-full">Checkout</ButtonLink></aside></div></section>; }
