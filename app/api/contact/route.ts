import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validators";
import { createAnonServerSupabaseClient } from "@/lib/supabaseServer";
export async function POST(request: Request) { const parsed = contactSchema.safeParse(await request.json().catch(() => null)); if (!parsed.success) return NextResponse.json({ error: "Please complete all required fields." }, { status: 400 }); const supabase = createAnonServerSupabaseClient(); const { error } = await supabase.from("contact_messages").insert(parsed.data); if (error) return NextResponse.json({ error: "Could not save message." }, { status: 500 }); return NextResponse.json({ ok: true }); }
