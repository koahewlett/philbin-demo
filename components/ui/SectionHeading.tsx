export function SectionHeading({ eyebrow, title, children }: { eyebrow?: string; title: string; children?: React.ReactNode }) {
  return <div className="mx-auto mb-10 max-w-2xl text-center">{eyebrow && <p className="mb-3 text-sm font-extrabold uppercase tracking-[0.22em] text-pantry-orange">{eyebrow}</p>}<h2 className="text-3xl font-black tracking-tight text-pantry-ink md:text-4xl">{title}</h2>{children && <p className="mt-4 text-base leading-7 text-pantry-muted">{children}</p>}</div>;
}
