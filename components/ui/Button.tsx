import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "outline";
const styles: Record<Variant, string> = {
  primary: "bg-pantry-orange text-white shadow-shelf hover:bg-pantry-deep",
  secondary: "bg-pantry-soft text-pantry-deep hover:bg-orange-100",
  ghost: "text-pantry-ink hover:bg-pantry-soft",
  outline: "border border-pantry-border bg-white text-pantry-ink hover:border-pantry-orange hover:text-pantry-deep"
};

export function Button({ className, variant = "primary", ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return <button className={cn("focus-ring inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-bold transition disabled:cursor-not-allowed disabled:opacity-60", styles[variant], className)} {...props} />;
}

export function ButtonLink({ className, variant = "primary", href, ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: Variant; href: string }) {
  return <Link href={href} className={cn("focus-ring inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-bold transition", styles[variant], className)} {...props} />;
}
