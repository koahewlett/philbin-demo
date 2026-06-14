"use client";
export function QuantitySelector({ value, onChange, max = 99 }: { value: number; onChange: (n: number) => void; max?: number }) {
  return <div className="inline-flex items-center rounded-full border border-pantry-border bg-white"><button className="px-4 py-2 text-lg font-black" onClick={() => onChange(Math.max(1, value - 1))} aria-label="Decrease quantity">−</button><span className="w-10 text-center text-sm font-black">{value}</span><button className="px-4 py-2 text-lg font-black" onClick={() => onChange(Math.min(max, value + 1))} aria-label="Increase quantity">+</button></div>;
}
