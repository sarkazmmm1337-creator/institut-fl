// Каталог-заглушка для каркаса. Реальные позиции подставляются сюда или приходят из CMS/API.

export type Dept = "tops" | "bottoms" | "outer" | "acc";
export type Gender = "men" | "women" | "unisex";
export type Section = "men" | "women";

export interface Product {
  slug: string;
  code: string;
  name: string;
  type: string;
  dept: Dept;
  gender: Gender;
  price: number;
  sizes: string[];
  issued: string;
}

export const DEPTS: Record<Dept, string> = {
  tops: "Верх",
  bottoms: "Низ",
  outer: "Верхняя одежда",
  acc: "Аксессуары",
};

const S = ["XS", "S", "M", "L", "XL"];
const ONE = ["One size"];

export const SECTIONS: Record<Section, string> = { men: "Мужское", women: "Женское" };

const ROWS: [Dept, Gender, string, number, string[]][] = [
  ["tops", "unisex", "Футболка", 5900, S],
  ["tops", "women", "Лонгслив", 6900, S],
  ["tops", "unisex", "Худи", 12900, S],
  ["tops", "men", "Свитшот", 8900, S],
  ["bottoms", "men", "Брюки", 13900, S],
  ["bottoms", "women", "Джинсы", 15900, S],
  ["outer", "men", "Куртка", 27900, S],
  ["acc", "unisex", "Кепка", 4900, ONE],
  ["acc", "women", "Сумка", 9900, ONE],
];

// Выпуски: текущий в продаже, прошлые уходят в «Архив».
export const ISSUE = { no: "001", date: "12.12.26" };
export const PAST_ISSUES: { no: string; title: string }[] = [];

export const PRODUCTS: Product[] = ROWS.map(([dept, gender, type, price, sizes], i) => {
  const n = String(i + 1).padStart(2, "0");
  return {
    slug: n,
    code: `ИФЛ-001/${n}`,
    name: `Позиция ${n}`,
    type,
    dept,
    gender,
    price,
    sizes,
    issued: `2026-11-${String(2 + i).padStart(2, "0")}`,
  };
});

export const SIZE_CHART = {
  head: ["Размер", "Грудь, см", "Длина, см"],
  rows: [
    ["XS", "—", "—"],
    ["S", "—", "—"],
    ["M", "—", "—"],
    ["L", "—", "—"],
    ["XL", "—", "—"],
  ],
};

export const bySlug = (slug: string) => PRODUCTS.find((p) => p.slug === slug);

export const inSection = (p: Product, s: Section) => p.gender === s || p.gender === "unisex";

export function searchProducts(q: string) {
  const t = q.trim().toLowerCase();
  if (!t) return [];
  return PRODUCTS.filter((p) => [p.name, p.type, p.code, DEPTS[p.dept]].some((v) => v.toLowerCase().includes(t)));
}
