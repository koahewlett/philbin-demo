"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartItem, Product } from "@/types";

type CartState = {
  items: CartItem[];
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
};

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      addItem: (product, quantity = 1) => set((state) => {
        const existing = state.items.find((i) => i.productId === product.id);
        if (existing) {
          return { items: state.items.map((i) => i.productId === product.id ? { ...i, quantity: Math.min(i.quantity + quantity, product.stock_quantity || 99) } : i) };
        }
        return { items: [...state.items, { productId: product.id, slug: product.slug, name: product.name, price: product.price, image_url: product.image_url, quantity, stock_quantity: product.stock_quantity }] };
      }),
      removeItem: (productId) => set((state) => ({ items: state.items.filter((i) => i.productId !== productId) })),
      updateQuantity: (productId, quantity) => set((state) => ({ items: state.items.map((i) => i.productId === productId ? { ...i, quantity: Math.max(1, Math.min(quantity, i.stock_quantity || 99)) } : i) })),
      clearCart: () => set({ items: [] })
    }),
    { name: "paw-pantry-cart" }
  )
);

export function cartTotals(items: CartItem[]) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 5000 || subtotal === 0 ? 0 : 599;
  const tax = Math.round(subtotal * 0.0825);
  return { subtotal, shipping, tax, total: subtotal + shipping + tax };
}
