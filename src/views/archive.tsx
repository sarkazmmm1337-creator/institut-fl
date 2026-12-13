"use client";
import { useMemo, useState } from "react";
import { DEPTS, PRODUCTS, SECTIONS, ISSUE, PAST_ISSUES, inSection, type Dept, type Section } from "@/data/products";
import { A } from "@/lib/link";
import { F } from "@/components/fake";
import { ProductCard } from "@/components/product-card";

type Sort = "default" | "new" | "price-asc" | "price-desc";
const SORTS: { id: Sort; label: string }[] = [
  { id: "default", label: "По умолчанию" },
  { id: "new", label: "Новые" },
  { id: "price-asc", label: "Цена ↑" },
  { id: "price-desc", label: "Цена ↓" },
];

export function CatalogView({ section }: { section: Section }) {
  const [dept, setDept] = useState<Dept | "all">("all");
  const [sort, setSort] = useState<Sort>("default");

  const items = useMemo(() => {
    const s = PRODUCTS.filter((p) => inSection(p, section) && (dept === "all" || p.dept === dept));
    if (sort === "price-asc") s.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") s.sort((a, b) => b.price - a.price);
    if (sort === "new") s.sort((a, b) => b.issued.localeCompare(a.issued));
    return s;
  }, [dept, sort, section]);

  const present = new Set(PRODUCTS.filter((p) => inSection(p, section)).map((p) => p.dept));
  const tabs: [Dept | "all", string][] = [["all", "Все"], ...(Object.entries(DEPTS) as [Dept, string][]).filter(([d]) => present.has(d))];

  return (
    <div className="px-4 pt-6 pb-16 md:px-6">
      <h1 className="sr-only">{SECTIONS[section]}</h1>
      <div className="flex flex-col items-center gap-3 md:flex-row md:justify-between">
        <div className="no-scrollbar flex gap-1 overflow-x-auto" role="tablist" aria-label="Категории">
          {tabs.map(([id, label]) => (
            <button
              key={id}
              role="tab"
              aria-selected={dept === id}
              onClick={() => setDept(id)}
              className={`label shrink-0 px-2 py-1 underline-offset-4 ${dept === id ? "underline" : "text-mute hover:text-ink"}`}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <span className="label text-mute" aria-live="polite">
            {items.length} поз.
          </span>
          <label htmlFor="sort" className="sr-only">
            Сортировка
          </label>
          <select
            id="sort"
            value={sort}
            onChange={(e) => setSort(e.target.value as Sort)}
            className="label bg-paper py-1 outline-none"
          >
            {SORTS.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-10 md:grid-cols-3 md:gap-x-4 xl:grid-cols-4">
        {items.map((p) => (
          <ProductCard key={p.slug} p={p} />
        ))}
      </div>
    </div>
  );
}

export function ArchiveView() {
  return (
    <div className="flex min-h-[70svh] flex-col items-center justify-center px-4 py-16 text-center">
      <h1 className="h-display text-[22px] md:text-[28px]">
        <F t="Архив" />
      </h1>
      {PAST_ISSUES.length === 0 ? (
        <>
          <p className="mt-4 max-w-sm text-[14px] text-mute">
            Здесь будут прошлые выпуски. Архив откроется после выпуска 002.
          </p>
          <p className="label mt-8 text-mute">Сейчас в продаже: выпуск {ISSUE.no}</p>
          <div className="mt-3 flex gap-3">
            {(Object.entries(SECTIONS) as [Section, string][]).map(([id, l]) => (
              <A key={id} href={`/${id}`} className="label border border-ink px-5 py-2.5 hover:bg-ink hover:text-paper">
                <F t={l} />
              </A>
            ))}
          </div>
        </>
      ) : null}
    </div>
  );
}
