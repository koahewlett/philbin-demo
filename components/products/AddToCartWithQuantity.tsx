"use client";
import { useState } from "react";
import type { Product } from "@/types";
import { QuantitySelector } from "./QuantitySelector";
import { AddToCartButton } from "./AddToCartButton";
export function AddToCartWithQuantity({ product }: { product: Product }) { const [quantity, setQuantity] = useState(1); return <div className="flex flex-wrap items-center gap-4"><QuantitySelector value={quantity} onChange={setQuantity} max={product.stock_quantity || 99} /><AddToCartButton product={product} quantity={quantity} className="min-w-44" /></div>; }
