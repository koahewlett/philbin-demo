"use client";
import Link from "next/link";
import { ShoppingBag, Menu, X } from "lucide-react";
import { useState } from "react";
import { useCartStore } from "@/lib/cartStore";
import { ButtonLink } from "@/components/ui/Button";

const links = [{ href: "/shop", label: "Shop" }, { href: "/shop/food", label: "Food" }, { href: "/shop/toys", label: "Toys" }, { href: "/about", label: "About" }, { href: "/contact", label: "Contact" }];
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const count = useCartStore((s) => s.items.reduce((sum, item) => sum + item.quantity, 0));
  return <header className="sticky top-0 z-40 border-b border-orange-100 bg-white/95 backdrop-blur"><div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8"><Link href="/" className="group flex items-center gap-3"><span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-pantry-orange text-xl text-white shadow-shelf">🐾</span><span><span className="block text-lg font-black leading-5 tracking-tight">Paw & Pantry</span><span className="block text-xs font-bold uppercase tracking-[0.18em] text-pantry-orange">Pet market</span></span></Link><nav className="hidden items-center gap-7 md:flex">{links.map((l) => <Link className="text-sm font-bold text-pantry-muted hover:text-pantry-deep" href={l.href} key={l.href}>{l.label}</Link>)}</nav><div className="flex items-center gap-2"><Link href="/cart" className="focus-ring relative rounded-full p-3 hover:bg-pantry-soft" aria-label="Cart"><ShoppingBag className="h-5 w-5" />{count > 0 && <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-pantry-orange px-1 text-xs font-black text-white">{count}</span>}</Link><ButtonLink href="/shop" className="hidden md:inline-flex">Shop now</ButtonLink><button aria-label="Toggle menu" onClick={() => setOpen(!open)} className="focus-ring rounded-full p-3 md:hidden">{open ? <X /> : <Menu />}</button></div></div>{open && <div className="border-t border-orange-100 bg-white px-4 py-4 md:hidden">{links.map((l) => <Link onClick={() => setOpen(false)} className="block rounded-2xl px-3 py-3 text-sm font-bold hover:bg-pantry-soft" href={l.href} key={l.href}>{l.label}</Link>)}</div>}</header>;
}
