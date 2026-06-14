import type { Product } from "@/types";
import { ProductCard } from "./ProductCard";
import { EmptyState } from "@/components/ui/EmptyState";
export function ProductGrid({ products }: { products: Product[] }) {
  if (!products.length) return <EmptyState title="No products found" message="Try another shelf, pet type, or search term." />;
  return <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{products.map((p) => <ProductCard key={p.id} product={p} />)}</div>;
}
