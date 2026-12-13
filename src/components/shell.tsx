"use client";
import { AnimatePresence, motion, MotionConfig } from "motion/react";
import { Menu, X } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { A, usePath } from "@/lib/link";
import { useCart, cartTotals } from "@/lib/cart";
import { PRODUCTS, searchProducts } from "@/data/products";
import { rub } from "@/lib/format";
import { F, BrandName } from "./fake";

export const NAV = [
  { href: "/men", label: "Мужское" },
  { href: "/women", label: "Женское" },
  { href: "/archive", label: "Архив" },
  { href: "/about", label: "О бренде" },
];

export function Placeholder({ label = "Фото", className = "" }: { label?: string; className?: string }) {
  return (
    <div className={`relative overflow-hidden bg-ph ${className}`} aria-hidden="true">
      <svg className="absolute inset-0 h-full w-full text-line" preserveAspectRatio="none" viewBox="0 0 100 100">
        <line x1="0" y1="0" x2="100" y2="100" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        <line x1="100" y1="0" x2="0" y2="100" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      </svg>
      {label && <span className="label absolute top-2 left-2 text-[10px] text-mute">{label}</span>}
    </div>
  );
}

function CartCount() {
  const lines = useCart((s) => s.lines);
  const [m, setM] = useState(false);
  useEffect(() => {
    setM(true);
  }, []);
  return <>{m ? cartTotals(lines).count : 0}</>;
}

function Search({ onClose }: { onClose: () => void }) {
  const [q, setQ] = useState("");
  const res = searchProducts(q);
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [onClose]);
  return (
    <div className="border-b border-line bg-paper px-4 pb-4 md:px-6" role="search">
      <div className="flex items-center gap-3 border-b border-ink">
        <label htmlFor="q" className="sr-only">
          Поиск по каталогу
        </label>
        <input
          id="q"
          autoFocus
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Название, тип или код"
          className="h-10 w-full bg-transparent text-[14px] outline-none placeholder:text-mute"
        />
        <button onClick={onClose} className="label text-mute hover:text-ink" aria-label="Закрыть поиск">
          <X size={16} />
        </button>
      </div>
      {q.trim() && (
        <ul className="mt-2" aria-live="polite">
          {res.length === 0 && <li className="label py-2 text-mute">Ничего не найдено</li>}
          {res.slice(0, 6).map((p) => (
            <li key={p.slug}>
              <A href={`/item/${p.slug}`} onClick={onClose} className="flex items-center justify-between py-2 hover:underline underline-offset-4">
                <span className="label">
                  {p.name} · {p.type}
                </span>
                <span className="label text-mute">{rub(p.price)}</span>
              </A>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Header() {
  const path = usePath();
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState(false);
  const openDrawer = useCart((s) => s.setDrawer);
  useEffect(() => {
    setOpen(false);
    setSearch(false);
  }, [path]);
  const link = (href: string) => `label hover:underline underline-offset-4 ${path === href || path.startsWith(href + "/") ? "underline" : ""}`;
  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-paper">
      <div className="flex h-12 items-center justify-between gap-4 px-4 md:px-6">
        <div className="flex items-center gap-6">
          <A href="/" className="brand text-[14px]" aria-label="На главную">
            <BrandName text="ИФЛ" />
          </A>
          <nav className="hidden items-center gap-6 md:flex" aria-label="Основная навигация">
            {NAV.map((n) => (
              <A key={n.href} href={n.href} className={link(n.href)}>
                <F t={n.label} />
              </A>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <button className="label hover:underline underline-offset-4" onClick={() => setSearch((v) => !v)} aria-expanded={search}>
            <F t="Поиск" />
          </button>
          <button className="label whitespace-nowrap hover:underline underline-offset-4" onClick={() => openDrawer(true)}>
            <F t="Корзина" /> (<CartCount />)
          </button>
          <button
            className="label md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Закрыть меню" : "Открыть меню"}
            aria-expanded={open}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
      {search && <Search onClose={() => setSearch(false)} />}
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            className="overflow-hidden md:hidden"
            aria-label="Мобильная навигация"
          >
            <div className="flex flex-col gap-4 px-4 pt-2 pb-6">
              {NAV.map((n) => (
                <A key={n.href} href={n.href} className="label">
                  <F t={n.label} />
                </A>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

function Drawer() {
  const { drawer, setDrawer, lines, remove, setQty } = useCart();
  const path = usePath();
  const [m, setM] = useState(false);
  useEffect(() => {
    setM(true);
  }, []);
  useEffect(() => {
    setDrawer(false);
  }, [path, setDrawer]);
  useEffect(() => {
    if (!drawer) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawer(false);
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [drawer, setDrawer]);
  const { sum } = cartTotals(lines);
  return (
    <AnimatePresence>
      {m && drawer && (
        <>
          <motion.div
            className="fixed inset-0 z-[70] bg-ink/20"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDrawer(false)}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Корзина"
            className="fixed inset-y-0 right-0 z-[80] flex w-full max-w-[400px] flex-col bg-paper"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.25 }}
          >
            <div className="flex h-12 items-center justify-between border-b border-line px-4">
              <span className="label">
                <F t="Корзина" /> ({cartTotals(lines).count})
              </span>
              <button onClick={() => setDrawer(false)} aria-label="Закрыть корзину" autoFocus>
                <X size={18} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-4">
              {lines.length === 0 && <p className="label py-10 text-center text-mute">Корзина пуста</p>}
              <ul>
                {lines.map((l) => {
                  const p = PRODUCTS.find((x) => x.slug === l.slug);
                  if (!p) return null;
                  return (
                    <li key={l.slug + l.size} className="flex gap-3 border-b border-line py-4">
                      <A href={`/item/${p.slug}`} className="w-16 shrink-0">
                        <Placeholder className="aspect-[3/4]" label="" />
                      </A>
                      <div className="flex flex-1 flex-col">
                        <div className="flex justify-between gap-2">
                          <A href={`/item/${p.slug}`} className="label hover:underline">
                            {p.name}
                          </A>
                          <span className="label">{rub(p.price * l.qty)}</span>
                        </div>
                        <span className="label mt-1 text-mute">Размер {l.size}</span>
                        <div className="mt-auto flex items-center justify-between pt-2">
                          <div className="flex items-center gap-3">
                            <button className="label" onClick={() => setQty(l.slug, l.size, l.qty - 1)} aria-label="Меньше">
                              −
                            </button>
                            <span className="label">{l.qty}</span>
                            <button className="label" onClick={() => setQty(l.slug, l.size, l.qty + 1)} aria-label="Больше">
                              +
                            </button>
                          </div>
                          <button className="label text-mute hover:text-ink" onClick={() => remove(l.slug, l.size)}>
                            Удалить
                          </button>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
            {lines.length > 0 && (
              <div className="border-t border-line p-4">
                <div className="flex justify-between">
                  <span className="label">Итого</span>
                  <span className="label">{rub(sum)}</span>
                </div>
                <A href="/cart" className="label mt-4 block bg-ink py-3 text-center text-paper">
                  Оформить
                </A>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

function Footer() {
  return (
    <footer className="flex flex-col gap-3 px-4 py-6 md:flex-row md:items-center md:justify-between md:px-6">
      <div className="flex flex-col gap-1">
        <span className="label text-mute">
          <BrandName step={60} /> © 2026
        </span>
        <span className="text-[12px] lowercase text-mute">ты можешь больше ничего не изображать</span>
      </div>
      <nav className="flex gap-6" aria-label="Нижняя навигация">
        {[
          { href: "/info", label: "Доставка" },
          { href: "/contacts", label: "Контакты" },
        ].map((n) => (
          <A key={n.href} href={n.href} className="label text-mute hover:text-ink">
            {n.label}
          </A>
        ))}
      </nav>
    </footer>
  );
}

function Toast() {
  const toast = useCart((s) => s.toast);
  const show = useCart((s) => s.showToast);
  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => show(null), 2500);
    return () => clearTimeout(id);
  }, [toast, show]);
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-[60] flex justify-center px-4" aria-live="polite">
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
            className="pointer-events-auto flex items-center gap-4 border border-ink bg-paper px-4 py-3"
          >
            <span className="label">{toast}</span>

          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Shell({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <Header />
      <main id="main" className="min-h-[80svh] pt-12">
        {children}
      </main>
      <Footer />
      <Toast />
      <Drawer />
    </MotionConfig>
  );
}
