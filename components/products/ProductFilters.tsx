"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { Input } from "@/components/ui/Input";
const categories = ["", "Dog Food", "Cat Food", "Treats", "Toys", "Accessories"];
const petTypes = ["", "Dog", "Cat", "Both"];
const sorts = [["featured", "Featured"], ["price_asc", "Price low to high"], ["price_desc", "Price high to low"], ["newest", "Newest"]];
export function ProductFilters() {
  const router = useRouter(); const params = useSearchParams();
  function setParam(key: string, value: string) { const next = new URLSearchParams(params.toString()); value ? next.set(key, value) : next.delete(key); router.push(`/shop?${next.toString()}`); }
  return <div className="mb-8 grid gap-3 rounded-pantry border border-orange-100 bg-pantry-soft p-4 md:grid-cols-4"><Input placeholder="Search products" defaultValue={params.get("search") || ""} onKeyDown={(e) => { if (e.key === "Enter") setParam("search", (e.target as HTMLInputElement).value); }} /><select className="rounded-2xl border border-pantry-border bg-white px-4 py-3 text-sm font-semibold" value={params.get("category") || ""} onChange={(e) => setParam("category", e.target.value)}>{categories.map((c) => <option value={c} key={c}>{c || "All categories"}</option>)}</select><select className="rounded-2xl border border-pantry-border bg-white px-4 py-3 text-sm font-semibold" value={params.get("pet_type") || ""} onChange={(e) => setParam("pet_type", e.target.value)}>{petTypes.map((p) => <option value={p} key={p}>{p || "All pets"}</option>)}</select><select className="rounded-2xl border border-pantry-border bg-white px-4 py-3 text-sm font-semibold" value={params.get("sort") || "featured"} onChange={(e) => setParam("sort", e.target.value)}>{sorts.map(([v, l]) => <option value={v} key={v}>{l}</option>)}</select></div>;
}
