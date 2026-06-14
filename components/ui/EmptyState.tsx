import { ButtonLink } from "./Button";
export function EmptyState({ title, message, href = "/shop", action = "Start shopping" }: { title: string; message: string; href?: string; action?: string }) {
  return <div className="rounded-pantry border border-dashed border-orange-200 bg-pantry-soft p-10 text-center"><div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-white text-2xl">🐾</div><h2 className="text-2xl font-black">{title}</h2><p className="mx-auto mt-2 max-w-md text-pantry-muted">{message}</p><ButtonLink className="mt-6" href={href}>{action}</ButtonLink></div>;
}
