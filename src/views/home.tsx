"use client";
import { Play } from "lucide-react";
import { A } from "@/lib/link";
import { Placeholder } from "@/components/shell";
import { F, BrandName } from "@/components/fake";
import { ISSUE } from "@/data/products";

export function HomeView() {
  return (
    <section className="relative h-[calc(100svh-48px)] min-h-[480px]">
      <div className="absolute inset-0">
        <Placeholder className="h-full w-full" label="Видео сезона · 16:9 · без звука, по кругу" />
      </div>
      <div className="label absolute bottom-4 left-4 flex items-center gap-2 text-mute md:left-6" aria-hidden="true">
        <Play size={12} /> 00:00 / 01:30
      </div>
      <div className="relative flex h-full flex-col items-center justify-center px-4 text-center">
        <span className="label text-mute">
          Выпуск {ISSUE.no} · {ISSUE.date}
        </span>
        <h1 className="brand mt-4 text-[clamp(30px,5.6vw,84px)]">
          <BrandName split />
        </h1>
        <div className="mt-8 flex gap-3">
          <A href="/men" className="label border border-ink px-5 py-2.5 hover:bg-ink hover:text-paper">
            <F t="Мужское" />
          </A>
          <A href="/women" className="label border border-ink px-5 py-2.5 hover:bg-ink hover:text-paper">
            <F t="Женское" />
          </A>
        </div>
      </div>
    </section>
  );
}
