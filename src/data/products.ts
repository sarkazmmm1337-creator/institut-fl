// Выпуск 001 «Человек без характеристик». Источник: бренд-бук, раздел «Выпуск 001».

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
  color: string;
  run: number; // тираж, шт.
  about: string;
  specs: string;
}

export const DEPTS: Record<Dept, string> = {
  tops: "Верх",
  bottoms: "Низ",
  outer: "Верхняя одежда",
  acc: "Аксессуары",
};

// Индексы вместо S/M/L: 0 ≈ XS–S, 1 ≈ M, 2 ≈ L, 3 ≈ XL
const S = ["0", "1", "2", "3"];
const ONE = ["Один размер"];

export const SECTIONS: Record<Section, string> = { men: "Мужское", women: "Женское" };

interface Row {
  dept: Dept;
  letter: string; // литера отдела в номере дела
  name: string;
  type: string;
  color: string;
  run: number;
  price: number;
  sizes: string[];
  about: string;
  specs: string;
}

const ROWS: Row[] = [
  {
    dept: "tops", letter: "Т", name: "Лицо не установлено", type: "Футболка oversized", color: "Выцветший чёрный",
    run: 300, price: 5900, sizes: S,
    about: "На спине бланк протокола опознания. Каждое поле заполнено словами «не установлено». Длина до середины бедра, плечо спущено на 9 см, корпус коробчатый.",
    specs: "Джерси 260 г/м², пигментное крашение, энзимная стирка. Печать водной краской. Боковые разрезы 6 см.",
  },
  {
    dept: "tops", letter: "Т", name: "Форма 17", type: "Лонгслив с удлинённым рукавом", color: "Сургуч",
    run: 250, price: 6900, sizes: S,
    about: "По рукавам идёт ростомер 0–190 см, на отметке 170 пометка «норма». Человек измерен, но не описан. Рукав длиннее на 14 см и собирается гармошкой.",
    specs: "Рибаный хлопок 280 г/м², гармент-дай. Трафаретная печать с переходом через шов. Отверстия для больших пальцев.",
  },
  {
    dept: "tops", letter: "Т", name: "Отказ от лица", type: "Худи heavyweight", color: "Выцветший чёрный",
    run: 200, price: 12900, sizes: S,
    about: "Капюшон выдвинут вперёд и закрывает верхнюю часть лица. Внутри зеркальная надпись «Личность не обнаружена». Её видит только носящий.",
    specs: "Футер 480 г/м². Капюшон из трёх деталей, люверсы, ручная обработка манжет. Укороченная талия, широкий рукав.",
  },
  {
    dept: "tops", letter: "Т", name: "Карантин", type: "Зип-худи с молнией через капюшон", color: "Грязный белый",
    run: 150, price: 14900, sizes: S,
    about: "Молния идёт через капюшон до макушки. Застёгнутое худи становится оболочкой с окном-сеткой на уровне глаз. На спине штамп «Выбыл».",
    specs: "Футер 420 г/м². Двусторонняя металлическая молния, окно-сетка 14×3 см.",
  },
  {
    dept: "tops", letter: "Т", name: "Свидетель", type: "Свитшот boxy", color: "Серый бетон",
    run: 250, price: 8900, sizes: S,
    about: "На груди скан пустого коридора поликлиники. На спине мелко: «Свидетель ничего не видел». Силуэт короткий и коробчатый.",
    specs: "Футер 400 г/м², DTG-печать 24×18 см, кислотная стирка. Резинка низа 9 см.",
  },
  {
    dept: "bottoms", letter: "Н", name: "Опись имущества", type: "Широкие брюки", color: "Графит",
    run: 200, price: 13900, sizes: S,
    about: "Двенадцать пронумерованных карманов. На бедре карман A5 с окном, внутри карточка описи: предмет, количество, состояние.",
    specs: "Твил 340 г/м², стоун-вош. Усиленный клин в шаге, металлическая пластина с номером на поясе.",
  },
  {
    dept: "bottoms", letter: "Н", name: "Деперсонализация", type: "Деним distressed", color: "Чёрный washed",
    run: 150, price: 15900, sizes: S,
    about: "Каждая пара шлифуется вручную там, где у джинсов обычно логотип. Пары не повторяются. Сзади пустая нашивка с одним номером.",
    specs: "Японский деним 14 oz. Кожаная нашивка. На внутреннем поясе семь правил Протокола 0.",
  },
  {
    dept: "bottoms", letter: "Н", name: "Частичное отсутствие", type: "Брюки zip-off", color: "Холодный синий",
    run: 200, price: 14500, sizes: S,
    about: "Низ штанин отстёгивается у колена. Внутри отстёгнутой части напечатано «Изъято». Человек становится короче на одну роль.",
    specs: "Рипстоп 220 г/м², круговая молния у колена, пунктирная линия отреза.",
  },
  {
    dept: "outer", letter: "В", name: "Архивная единица", type: "Рабочая куртка", color: "Выцветший чёрный",
    run: 120, price: 27900, sizes: S,
    about: "На спине ярлык архивной коробки: фонд, опись, дело, хранить постоянно. Внутри карман для документа, который больше не нужен.",
    specs: "Вощёный хлопок 12 oz, стёганая подкладка, вельветовый воротник, фурнитура без логотипа.",
  },
  {
    dept: "acc", letter: "П", name: "Без опознавательных знаков", type: "Кепка", color: "Графит",
    run: 300, price: 4900, sizes: ONE,
    about: "Спереди только плашка цензуры, вышитая тон в тон. Сзади пластина с номером.",
    specs: "Стираный твил, мягкая форма, 6 панелей. Плашка 6×1 см.",
  },
  {
    dept: "acc", letter: "П", name: "Ремень учёта", type: "Ремень", color: "Чёрный",
    run: 300, price: 5500, sizes: ONE,
    about: "Хвост до колена. Пряжка в форме архивного зажима. Люверсы пронумерованы от 1 до 17.",
    specs: "Стропа 38 мм, длина 160 см, металлическая пряжка.",
  },
  {
    dept: "acc", letter: "П", name: "Вещественное доказательство", type: "Сумка-слинг", color: "Дым / беж",
    run: 200, price: 9900, sizes: ONE,
    about: "Дымчатая панель и сменная контрольная лента вскрытия. Всё, что вы носите с собой, становится уликой.",
    specs: "ПВХ-панель, 30×22 см, поле для номера.",
  },
];

// Выпуски: текущий в продаже, прошлые уходят в «Архив».
export const ISSUE = { no: "001", date: "12.12.26" };
export const PAST_ISSUES: { no: string; title: string }[] = [];

export const PRODUCTS: Product[] = ROWS.map(({ letter, ...row }, i) => {
  const n = String(i + 1).padStart(2, "0");
  return {
    ...row,
    slug: n,
    code: `ИФЛ-001/${n}-${letter}`,
    gender: "unisex", // пол в бренд-буке не задан: все формы показаны в обоих разделах
    issued: "2026-12-12",
  };
});

export const SIZE_CHART = {
  head: ["Индекс", "Примерно", "Грудь, см", "Длина, см"],
  rows: [
    ["0", "XS–S", "—", "—"],
    ["1", "M", "—", "—"],
    ["2", "L", "—", "—"],
    ["3", "XL", "—", "—"],
  ],
};

export const bySlug = (slug: string) => PRODUCTS.find((p) => p.slug === slug);

export const inSection = (p: Product, s: Section) => p.gender === s || p.gender === "unisex";

export function searchProducts(q: string) {
  const t = q.trim().toLowerCase();
  if (!t) return [];
  return PRODUCTS.filter((p) => [p.name, p.type, p.code, DEPTS[p.dept]].some((v) => v.toLowerCase().includes(t)));
}
