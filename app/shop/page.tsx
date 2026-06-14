import { Suspense } from "react";
import { ProductFilters } from "@/components/products/ProductFilters";
import { ProductGrid } from "@/components/products/ProductGrid";
import { getProducts } from "@/lib/products";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
export const metadata = { title: "Shop pet food and toys" };
export const dynamic = "force-dynamic";
export default async function ShopPage({ searchParams }: { searchParams: Record<string, string | undefined> }) {
  let products = [] as Awaited<ReturnType<typeof getProducts>>;
  try { products = await getProducts(searchParams); } catch { products = []; }
  return <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"><div className="mb-8"><p className="font-black uppercase tracking-[.2em] text-pantry-orange">Shop</p><h1 className="mt-2 text-4xl font-black">Pet pantry shelves</h1><p className="mt-3 max-w-2xl text-pantry-muted">Filter by pet, shelf, price, and newest arrivals.</p></div><Suspense fallback={<LoadingSpinner />}><ProductFilters /></Suspense><ProductGrid products={products} /></section>;
}
