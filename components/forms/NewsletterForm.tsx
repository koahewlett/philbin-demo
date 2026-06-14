"use client";
import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useToast } from "@/components/ui/Toast";

export function NewsletterForm({ compact = false }: { compact?: boolean }) {
  const [email, setEmail] = useState(""); const [loading, setLoading] = useState(false); const toast = useToast();
  async function submit(e: FormEvent) { e.preventDefault(); setLoading(true); const res = await fetch("/api/newsletter", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email }) }); const data = await res.json().catch(() => ({})); setLoading(false); if (!res.ok) return toast.push(data.error || "Could not sign up", "error"); setEmail(""); toast.push(data.message || "You're on the list."); }
  return <form onSubmit={submit} className={compact ? "mt-5 flex max-w-sm gap-2" : "mx-auto mt-6 flex max-w-lg gap-2"}><Input aria-label="Email address" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required /><Button disabled={loading}>{loading ? "Saving..." : "Join"}</Button></form>;
}
