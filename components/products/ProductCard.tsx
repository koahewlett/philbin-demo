import Link from "next/link";
import type { Product } from "@/types";
import { formatPrice } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import { ProductImage } from "./ProductImage";
import { AddToCartButton } from "./AddToCartButton";
export function ProductCard({ product }: { product: Product }) {
  return <article className="group overflow-hidden rounded-pantry border border-orange-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-shelf"><Link href={`/product/${product.slug}`} className="block bg-pantry-soft p-4"><div className="aspect-square overflow-hidden rounded-[1.1rem] bg-white"><ProductImage src={product.image_url} alt={product.name} className="h-full w-full transition duration-500 group-hover:scale-105" /></div></Link><div className="p-5"><div className="mb-3 flex items-center justify-between gap-2"><Badge>{product.category}</Badge><span className="text-xs font-bold text-amber-600">★★★★★</span></div><Link href={`/product/${product.slug}`} className="text-lg font-black leading-snug hover:text-pantry-deep">{product.name}</Link><p className="mt-2 line-clamp-2 text-sm leading-6 text-pantry-muted">{product.short_description}</p><div className="mt-5 flex items-center justify-between gap-3"><div><p className="text-xl font-black">{formatPrice(product.price)}</p><p className="text-xs font-bold text-pantry-muted">{product.stock_quantity > 0 ? `${product.stock_quantity} in stock` : "Out of stock"}</p></div><AddToCartButton product={product} className="px-4 py-2" /></div></div></article>;
}
