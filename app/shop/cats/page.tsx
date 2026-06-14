import { ProductGrid } from "@/components/products/ProductGrid";
import { getProducts } from "@/lib/products";
export const dynamic = "force-dynamic";
export const metadata = { title: "Cat products" };
export default async function CategoryPage() { let products = [] as Awaited<ReturnType<typeof getProducts>>; try { products = await getProducts(); } catch { products = []; } products = products.filter((p) => ["Cat", "Both"].includes(p.pet_type)); return <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"><p className="font-black uppercase tracking-[.2em] text-pantry-orange">Shelf</p><h1 className="mt-2 text-4xl font-black">Cat products</h1><p className="mt-3 max-w-2xl text-pantry-muted">Curated items from the Paw & Pantry catalog.</p><div className="mt-8"><ProductGrid products={products} /></div></section>; }
