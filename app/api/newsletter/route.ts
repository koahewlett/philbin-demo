import { NextResponse } from "next/server";
import { newsletterSchema } from "@/lib/validators";
import { createAnonServerSupabaseClient } from "@/lib/supabaseServer";
export async function POST(request: Request) { const parsed = newsletterSchema.safeParse(await request.json().catch(() => null)); if (!parsed.success) return NextResponse.json({ error: "Enter a valid email." }, { status: 400 }); const supabase = createAnonServerSupabaseClient(); const { error } = await supabase.from("newsletter_signups").insert(parsed.data); if (error?.code === "23505") return NextResponse.json({ message: "You're already on the list." }); if (error) return NextResponse.json({ error: "Could not save signup." }, { status: 500 }); return NextResponse.json({ message: "You're on the list." }); }
