"use client";
import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input, Label, Textarea } from "@/components/ui/Input";

export function ContactForm() {
  const [state, setState] = useState({ loading: false, message: "", error: "" });
  async function submit(e: FormEvent<HTMLFormElement>) { e.preventDefault(); setState({ loading: true, message: "", error: "" }); const form = new FormData(e.currentTarget); const body = Object.fromEntries(form.entries()); const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }); const data = await res.json().catch(() => ({})); if (!res.ok) setState({ loading: false, message: "", error: data.error || "Message could not be sent." }); else { e.currentTarget.reset(); setState({ loading: false, message: "Thanks. We saved your note and will get back soon.", error: "" }); } }
  return <form onSubmit={submit} className="rounded-pantry border border-orange-100 bg-white p-6 shadow-shelf"><div className="grid gap-5 md:grid-cols-2"><div><Label htmlFor="name">Name</Label><Input name="name" id="name" required /></div><div><Label htmlFor="email">Email</Label><Input name="email" id="email" type="email" required /></div></div><div className="mt-5"><Label htmlFor="subject">Subject</Label><Input name="subject" id="subject" /></div><div className="mt-5"><Label htmlFor="message">Message</Label><Textarea name="message" id="message" required /></div>{state.error && <p className="mt-4 text-sm font-bold text-red-600">{state.error}</p>}{state.message && <p className="mt-4 text-sm font-bold text-green-700">{state.message}</p>}<Button className="mt-6" disabled={state.loading}>{state.loading ? "Sending..." : "Send message"}</Button></form>;
}
