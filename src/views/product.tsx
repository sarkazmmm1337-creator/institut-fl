"use client";
import { AnimatePresence, motion } from "motion/react";
import { Minus, Plus, X } from "lucide-react";
import { useEffect, useState } from "react";
import { A } from "@/lib/link";
import { rub } from "@/lib/format";
import { useCart } from "@/lib/cart";
import { F } from "@/components/fake";
import { DEPTS, PRODUCTS, SECTIONS, SIZE_CHART } from "@/data/products";
import { ProductCard } from "@/components/product-card";
import { Placeholder } from "@/components/shell";

function SizeChart({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    const on = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, [onClose]);
  return (
    <motion.div
      className="fixed inset-0 z-[70] flex items-end justify-center bg-ink/50 md:items-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Размерная сетка"
    >
      <div className="w-full max-w-md bg-paper p-6" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between">
          <h2 className="h-display text-[24px]">Размерная сетка</h2>
          <button onClick={onClose} aria-label="Закрыть" className="p-2">
            <X size={18} />
          </button>
        </div>
        <table className="mt-4 w-full text-left text-[14px]">
          <thead>
            <tr className="border-b border-ink">
              {SIZE_CHART.head.map((h) => (
                <th key={h} className="label py-2 font-normal">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {SIZE_CHART.rows.map((r) => (
              <tr key={r[0]} className="border-b border-line">
                {r.map((c, i) => (
                  <td key={i} className="py-2">
                    {c}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-3 text-[12px] text-mute">Замеры добавятся после финализации лекал.</p>
      </div>
    </motion.div>
  );
}

function Accordion({ items }: { items: [string, string][] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="border-t border-line">
      {items.map(([t, c], i) => (
        <div key={t} className="border-b border-line">
          <button
            onClick={() => setOpen(open === i ? null : i)}
            className="flex w-full items-center justify-between py-3 text-left"
            aria-expanded={open === i}
          >
            <span className="label">{t}</span>
            {open === i ? <Minus size={14} /> : <Plus size={14} />}
          </button>
          {open === i && <p className="pb-4 text-[14px] text-ink/80">{c}</p>}
        </div>
      ))}
    </div>
  );
}

export function ProductView({ slug }: { slug: string }) {
  const p = PRODUCTS.find((x) => x.slug === slug);
  const add = useCart((s) => s.add);
  const openDrawer = useCart((s) => s.setDrawer);
  const [size, setSize] = useState<string | null>(null);
  const [err, setErr] = useState(false);
  const [chart, setChart] = useState(false);

  useEffect(() => {
    setSize(p && p.sizes.length === 1 ? p.sizes[0] : null);
    setErr(false);
  }, [slug, p]);

  if (!p) return <NotFoundView />;

  const related = PRODUCTS.filter((x) => x.slug !== p.slug).slice(0, 4);
  const onAdd = () => {
    if (!size) {
      setErr(true);
      return;
    }
    add(p.slug, size, 1);
    openDrawer(true);
  };

  return (
    <div className="px-4 py-6 md:px-8 md:py-8">
      <div className="label mb-4 text-mute">
        <A href={`/${p.gender === "women" ? "women" : "men"}`} className="hover:text-ink">
          {SECTIONS[p.gender === "women" ? "women" : "men"]}
        </A>{" "}
        / {DEPTS[p.dept]}
      </div>
      <div className="grid gap-6 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-7">
          <div className="no-scrollbar flex snap-x snap-mandatory gap-2 overflow-x-auto md:grid md:grid-cols-2 md:overflow-visible">
            {["Фото 1", "Фото 2", "Фото 3", "Фото 4"].map((l, i) => (
              <Placeholder
                key={l}
                label={l}
                className={`aspect-[4/5] w-[85%] shrink-0 snap-start md:w-auto ${i === 0 ? "md:col-span-2" : ""}`}
              />
            ))}
          </div>
        </div>
        <aside className="md:col-span-5">
          <div className="md:sticky md:top-20">
            <div className="label text-mute">{p.code}</div>
            <h1 className="h-display swap-host mt-2 text-[22px] md:text-[26px]"><F t={p.name} at={3} /></h1>
            <div className="mt-1 text-[14px] text-mute">{p.type}</div>
            <div className="mt-3 text-[15px]">{rub(p.price)}</div>

            <div className="mt-6 flex items-center justify-between">
              <span className="label">Размер</span>
              {p.sizes.length > 1 && (
                <button onClick={() => setChart(true)} className="label text-mute underline underline-offset-4 hover:text-ink">
                  Размерная сетка
                </button>
              )}
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5" role="radiogroup" aria-label="Размер">
              {p.sizes.map((s) => (
                <button
                  key={s}
                  role="radio"
                  aria-checked={size === s}
                  onClick={() => {
                    setSize(s);
                    setErr(false);
                  }}
                  className={`label h-11 min-w-12 border px-3 ${size === s ? "border-ink bg-ink text-paper" : "border-line hover:border-ink"}`}
                >
                  {s}
                </button>
              ))}
            </div>
            <p className="mt-2 min-h-[1.2em] text-[12px] text-accent" aria-live="assertive">
              {err && "Выберите размер"}
            </p>
            <button onClick={onAdd} className="label mt-2 h-11 w-full border border-ink hover:bg-ink hover:text-paper">
              В корзину
            </button>
            <div className="mt-6">
              <Accordion
                items={[
                  ["Описание", "Текст описания изделия: идея, силуэт, ключевые детали."],
                  ["Состав и уход", "Материал, состав, рекомендации по уходу."],
                  ["Доставка и возврат", "Доставка по России 2–6 дней. Возврат в течение 14 дней."],
                ]}
              />
            </div>
          </div>
        </aside>
      </div>

      <section className="mt-16 pt-4">
        <h2 className="label mb-5 text-center">Смотрите также</h2>
        <div className="grid grid-cols-2 gap-x-3 gap-y-10 md:grid-cols-4 md:gap-x-4">
          {related.map((r) => (
            <ProductCard key={r.slug} p={r} />
          ))}
        </div>
      </section>
      <AnimatePresence>{chart && <SizeChart onClose={() => setChart(false)} />}</AnimatePresence>
    </div>
  );
}

export function NotFoundView() {
  return (
    <section className="px-4 py-24 md:px-8">
      <div className="label text-mute">404</div>
      <h1 className="h-display mt-3 text-[26px] md:text-[34px]">Страница не найдена</h1>
      <A href="/men" className="label mt-6 inline-block bg-ink px-5 py-3 text-paper">
        В каталог
      </A>
    </section>
  );
}
