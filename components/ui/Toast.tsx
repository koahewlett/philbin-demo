"use client";
import { createContext, useContext, useMemo, useState } from "react";

type Toast = { id: number; message: string; type?: "success" | "error" };
const ToastContext = createContext<{ push: (message: string, type?: "success" | "error") => void } | null>(null);
export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const api = useMemo(() => ({ push: (message: string, type: "success" | "error" = "success") => {
    const id = Date.now(); setToasts((t) => [...t, { id, message, type }]); setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3000);
  }}), []);
  return <ToastContext.Provider value={api}>{children}<div className="fixed bottom-5 right-5 z-50 space-y-2">{toasts.map((t) => <div key={t.id} className={`rounded-2xl px-4 py-3 text-sm font-bold shadow-shelf ${t.type === "error" ? "bg-red-600 text-white" : "bg-pantry-ink text-white"}`}>{t.message}</div>)}</div></ToastContext.Provider>;
}
export function useToast() { const ctx = useContext(ToastContext); if (!ctx) throw new Error("useToast must be inside ToastProvider"); return ctx; }
