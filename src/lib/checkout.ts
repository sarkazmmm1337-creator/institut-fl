// Точка интеграции оформления заказа.
// Сейчас: демонстрационный режим — заявка НЕ отправляется, оплата НЕ проводится.
// Для запуска: заменить submitOrder на вызов API (например, POST /api/orders),
// а оплату — на редирект в платёжный шлюз (ЮKassa / CloudPayments / Т-Банк) на стороне сервера.
import type { CartLine } from "./cart";

export interface Delivery {
  id: "cdek" | "courier" | "pickup";
  name: string;
  price: number;
  term: string;
}

export const DELIVERY: Delivery[] = [
  { id: "cdek", name: "СДЭК, пункт выдачи", price: 450, term: "2–6 дней" },
  { id: "courier", name: "Курьер, Москва и Санкт-Петербург", price: 690, term: "1–2 дня" },
  { id: "pickup", name: "Самовывоз, Москва", price: 0, term: "по записи" },
];

export const FREE_DELIVERY_FROM = 20000;

export interface OrderDraft {
  name: string;
  phone: string;
  email: string;
  city: string;
  address: string;
  delivery: Delivery["id"];
  comment: string;
  lines: CartLine[];
}

export interface OrderResult {
  number: string;
  demo: true;
}

export async function submitOrder(draft: OrderDraft): Promise<OrderResult> {
  void draft;
  await new Promise((r) => setTimeout(r, 900));
  const n = Math.floor(1000 + Math.random() * 8999);
  return { number: `ЗК-001-${n}`, demo: true };
}
