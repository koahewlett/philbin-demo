import { NextRequest, NextResponse } from "next/server";
import { getProducts } from "@/lib/products";
export async function GET(request: NextRequest) { try { const sp = request.nextUrl.searchParams; const products = await getProducts({ category: sp.get("category") || undefined, pet_type: sp.get("pet_type") || undefined, featured: sp.get("featured") || undefined, search: sp.get("search") || undefined, sort: sp.get("sort") || undefined }); return NextResponse.json({ products }); } catch (error) { return NextResponse.json({ error: "Could not load products" }, { status: 500 }); } }
