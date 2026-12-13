"use client";
import { create } from "zustand";
import { persist, createJSONStorage, type StateStorage } from "zustand/middleware";
import { PRODUCTS } from "@/data/products";

export interface CartLine {
  slug: string;
  size: string;
  qty: number;
}

interface CartState {
  lines: CartLine[];
  toast: string | null;
  drawer: boolean;
  setDrawer: (v: boolean) => void;
  add: (slug: string, size: string, qty?: number) => void;
  remove: (slug: string, size: string) => void;
  setQty: (slug: string, size: string, qty: number) => void;
  setSize: (slug: string, size: string, next: string) => void;
  clear: () => void;
  showToast: (t: string | null) => void;
}

// localStorage может быть недоступен (приватный режим, песочница) — не падаем.
const safeStorage: StateStorage = {
  getItem: (k) => {
    try { return localStorage.getItem(k); } catch { return null; }
  },
  setItem: (k, v) => {
    try { localStorage.setItem(k, v); } catch { /* noop */ }
  },
  removeItem: (k) => {
    try { localStorage.removeItem(k); } catch { /* noop */ }
  },
};

const MAX_QTY = 5;

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      lines: [],
      toast: null,
      drawer: false,
      setDrawer: (drawer) => set({ drawer }),
      add: (slug, size, qty = 1) => {
        const lines = [...get().lines];
        const i = lines.findIndex((l) => l.slug === slug && l.size === size);
        if (i >= 0) lines[i] = { ...lines[i], qty: Math.min(MAX_QTY, lines[i].qty + qty) };
        else lines.push({ slug, size, qty });
        set({ lines });
      },
      remove: (slug, size) => set({ lines: get().lines.filter((l) => !(l.slug === slug && l.size === size)) }),
      setQty: (slug, size, qty) =>
        set({
          lines: get()
            .lines.map((l) => (l.slug === slug && l.size === size ? { ...l, qty: Math.max(1, Math.min(MAX_QTY, qty)) } : l)),
        }),
      setSize: (slug, size, next) => {
        if (size === next) return;
        const lines = get().lines;
        const cur = lines.find((l) => l.slug === slug && l.size === size);
        if (!cur) return;
        const other = lines.find((l) => l.slug === slug && l.size === next);
        let out = lines.filter((l) => !(l.slug === slug && l.size === size));
        if (other) out = out.map((l) => (l === other ? { ...l, qty: Math.min(MAX_QTY, l.qty + cur.qty) } : l));
        else out = lines.map((l) => (l === cur ? { ...l, size: next } : l));
        set({ lines: out });
      },
      clear: () => set({ lines: [] }),
      showToast: (toast) => set({ toast }),
    }),
    { name: "ifl-opis-v1", storage: createJSONStorage(() => safeStorage), partialize: (s) => ({ lines: s.lines }) },
  ),
);

export function cartTotals(lines: CartLine[]) {
  let count = 0;
  let sum = 0;
  for (const l of lines) {
    const p = PRODUCTS.find((x) => x.slug === l.slug);
    if (!p) continue;
    count += l.qty;
    sum += p.price * l.qty;
  }
  return { count, sum };
}
