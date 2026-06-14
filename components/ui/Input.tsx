import { InputHTMLAttributes, TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cn("focus-ring w-full rounded-2xl border border-pantry-border bg-white px-4 py-3 text-sm shadow-sm placeholder:text-gray-400", className)} {...props} />;
}
export function Textarea({ className, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className={cn("focus-ring min-h-36 w-full rounded-2xl border border-pantry-border bg-white px-4 py-3 text-sm shadow-sm placeholder:text-gray-400", className)} {...props} />;
}
export function Label({ children, htmlFor }: { children: React.ReactNode; htmlFor: string }) {
  return <label htmlFor={htmlFor} className="mb-2 block text-sm font-bold text-pantry-ink">{children}</label>;
}
