"use client";
import { Button } from "@/components/ui/Button";
import { useCartStore } from "@/lib/cartStore";
import type { Product } from "@/types";
import { useToast } from "@/components/ui/Toast";
export function AddToCartButton({ product, quantity = 1, className }: { product: Product; quantity?: number; className?: string }) {
  const add = useCartStore((s) => s.addItem); const toast = useToast();
  return <Button className={className} disabled={!product.stock_quantity} onClick={() => { add(product, quantity); toast.push(`${product.name} added to cart`); }}>{product.stock_quantity ? "Add to cart" : "Out of stock"}</Button>;
}
