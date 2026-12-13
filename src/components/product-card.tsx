"use client";
import { A } from "@/lib/link";
import { rub } from "@/lib/format";
import type { Product } from "@/data/products";
import { Placeholder } from "./shell";
import { F } from "./fake";

export function ProductCard({ p }: { p: Product }) {
  return (
    <A href={`/item/${p.slug}`} className="group block text-center" aria-label={`${p.name}, ${rub(p.price)}`}>
      <Placeholder className="aspect-[3/4]" label="" />
      <div className="label mt-3"><F t={p.name} at={3} /></div>
      <div className="label mt-1 text-mute">{rub(p.price)}</div>
    </A>
  );
}
