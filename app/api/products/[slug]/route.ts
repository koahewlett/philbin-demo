import { NextResponse } from "next/server";
import { getProduct } from "@/lib/products";
export async function GET(_: Request, { params }: { params: { slug: string } }) { const product = await getProduct(params.slug); if (!product) return NextResponse.json({ error: "Product not found" }, { status: 404 }); return NextResponse.json({ product }); }
