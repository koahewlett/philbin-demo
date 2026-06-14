import type { Product } from "@/types";
import { createAnonServerSupabaseClient } from "@/lib/supabaseServer";

export async function getProducts(params: Record<string, string | undefined> = {}): Promise<Product[]> {
  const supabase = createAnonServerSupabaseClient();
  let query = supabase.from("products").select("*").eq("is_active", true);
  if (params.category) query = query.eq("category", params.category);
  if (params.pet_type) query = query.eq("pet_type", params.pet_type);
  if (params.featured === "true") query = query.eq("is_featured", true);
  if (params.search) query = query.or(`name.ilike.%${params.search}%,short_description.ilike.%${params.search}%,description.ilike.%${params.search}%`);
  switch (params.sort) { case "price_asc": query = query.order("price", { ascending: true }); break; case "price_desc": query = query.order("price", { ascending: false }); break; case "newest": query = query.order("created_at", { ascending: false }); break; default: query = query.order("is_featured", { ascending: false }).order("created_at", { ascending: false }); }
  const { data, error } = await query;
  if (error) throw error;
  return (data || []) as Product[];
}
export async function getProduct(slug: string): Promise<Product | null> {
  const supabase = createAnonServerSupabaseClient();
  const { data, error } = await supabase.from("products").select("*").eq("slug", slug).eq("is_active", true).single();
  if (error) return null;
  return data as Product;
}
