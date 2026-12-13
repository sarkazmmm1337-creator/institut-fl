"use client";
import { Minus, Plus, X } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { A } from "@/lib/link";
import { rub } from "@/lib/format";
import { cartTotals, useCart } from "@/lib/cart";
import { DELIVERY, FREE_DELIVERY_FROM, submitOrder, type Delivery, type OrderResult } from "@/lib/checkout";
import { PRODUCTS } from "@/data/products";
import { Placeholder } from "@/components/shell";

const FIELDS = [
  { id: "name", label: "Имя", type: "text", ac: "name" },
  { id: "phone", label: "Телефон", type: "tel", ac: "tel" },
  { id: "email", label: "Email", type: "email", ac: "email" },
  { id: "address", label: "Город и адрес", type: "text", ac: "street-address" },
] as const;

function validate(v: Record<string, string>, delivery: Delivery["id"]) {
  const e: Record<string, string> = {};
  if (!v.name?.trim()) e.name = "Обязательное поле";
  if (!/^[+\d][\d\s()-]{9,}$/.test(v.phone || "")) e.phone = "Проверьте номер";
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v.email || "")) e.email = "Проверьте email";
  if (delivery !== "pickup" && !v.address?.trim()) e.address = "Обязательное поле";
  return e;
}

export function CartView() {
  const { lines, remove, setQty, setSize, clear } = useCart();
  const [mounted, setMounted] = useState(false);
  const [checkout, setCheckout] = useState(false);
  const [delivery, setDelivery] = useState<Delivery["id"]>("cdek");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState<OrderResult | null>(null);
  useEffect(() => {
    setMounted(true);
  }, []);

  const shown = mounted ? lines : [];
  const { count, sum } = cartTotals(shown);
  const d = DELIVERY.find((x) => x.id === delivery)!;
  const deliveryPrice = sum >= FREE_DELIVERY_FROM ? 0 : d.price;
  const total = sum + (count ? deliveryPrice : 0);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = Object.fromEntries(new FormData(e.currentTarget).entries()) as Record<string, string>;
    const errs = validate(fd, delivery);
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setSending(true);
    const r = await submitOrder({
      name: fd.name,
      phone: fd.phone,
      email: fd.email,
      city: "",
      address: fd.address || "",
      comment: "",
      delivery,
      lines,
    });
    setSending(false);
    setResult(r);
    clear();
  };

  if (result) {
    return (
      <section className="px-4 py-16 md:px-8">
        <div className="label text-mute">Заказ {result.number}</div>
        <h1 className="h-display mt-3 text-[26px] md:text-[34px]">Заказ оформлен</h1>
        <p className="mt-4 max-w-lg rounded-none border-l-2 border-accent pl-3 text-[14px] text-ink/80">
          Демо-режим: данные никуда не отправлены, оплата не проводилась. Интеграция подключается в src/lib/checkout.ts.
        </p>
        <A href="/men" className="label mt-6 inline-block bg-ink px-5 py-3 text-paper">
          В каталог
        </A>
      </section>
    );
  }

  return (
    <div className="px-4 py-8 md:px-6 md:py-10">
      <h1 className="h-display text-[22px] md:text-[28px]">{checkout ? "Оформление" : "Корзина"}</h1>
      {count === 0 ? (
        <div className="mt-8">
          <p className="text-[15px] text-mute">Корзина пуста.</p>
          <A href="/men" className="label mt-5 inline-block bg-ink px-5 py-3 text-paper">
            В каталог
          </A>
        </div>
      ) : (
        <div className="mt-6 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            {!checkout ? (
              <ul className="border-t border-line">
                {shown.map((l) => {
                  const p = PRODUCTS.find((x) => x.slug === l.slug);
                  if (!p) return null;
                  return (
                    <li key={`${l.slug}-${l.size}`} className="flex gap-3 border-b border-line py-4">
                      <A href={`/item/${p.slug}`} className="w-20 shrink-0">
                        <Placeholder className="aspect-[4/5]" label="" />
                      </A>
                      <div className="flex flex-1 flex-col gap-2">
                        <div className="flex justify-between gap-3">
                          <div>
                            <A href={`/item/${p.slug}`} className="text-[14px] hover:underline">
                              {p.name}
                            </A>
                            <div className="text-[12px] text-mute">{p.type}</div>
                          </div>
                          <button onClick={() => remove(l.slug, l.size)} aria-label={`Удалить ${p.name}`} className="h-8 w-8">
                            <X size={15} className="mx-auto" />
                          </button>
                        </div>
                        <div className="flex flex-wrap items-center gap-2">
                          <label className="sr-only" htmlFor={`s-${l.slug}-${l.size}`}>
                            Размер
                          </label>
                          <select
                            id={`s-${l.slug}-${l.size}`}
                            value={l.size}
                            onChange={(e) => setSize(l.slug, l.size, e.target.value)}
                            disabled={p.sizes.length === 1}
                            className="label h-9 border border-line bg-paper px-2 disabled:opacity-60"
                          >
                            {p.sizes.map((s) => (
                              <option key={s}>{s}</option>
                            ))}
                          </select>
                          <div className="flex h-9 items-center border border-line">
                            <button className="h-full w-9" onClick={() => setQty(l.slug, l.size, l.qty - 1)} aria-label="Уменьшить">
                              <Minus size={13} className="mx-auto" />
                            </button>
                            <span className="label w-6 text-center">{l.qty}</span>
                            <button className="h-full w-9" onClick={() => setQty(l.slug, l.size, l.qty + 1)} aria-label="Увеличить">
                              <Plus size={13} className="mx-auto" />
                            </button>
                          </div>
                          <span className="ml-auto text-[14px]">{rub(p.price * l.qty)}</span>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <form id="order" onSubmit={onSubmit} noValidate className="grid gap-4 md:grid-cols-2">
                {FIELDS.map((f) => (
                  <div key={f.id} className={f.id === "address" ? "md:col-span-2" : ""}>
                    <label htmlFor={f.id} className="label text-mute">
                      {f.label}
                    </label>
                    <input
                      id={f.id}
                      name={f.id}
                      type={f.type}
                      autoComplete={f.ac}
                      aria-invalid={!!errors[f.id]}
                      className={`mt-1 h-11 w-full border bg-transparent px-3 text-[16px] outline-none focus:border-ink ${errors[f.id] ? "border-accent" : "border-line"}`}
                    />
                    <p className="mt-1 min-h-[1.1em] text-[12px] text-accent">{errors[f.id]}</p>
                  </div>
                ))}
                <fieldset className="md:col-span-2">
                  <legend className="label mb-2 text-mute">Доставка</legend>
                  <div className="grid gap-2">
                    {DELIVERY.map((o) => (
                      <label
                        key={o.id}
                        className={`flex cursor-pointer items-center justify-between gap-3 border px-3 py-3 ${delivery === o.id ? "border-ink" : "border-line"}`}
                      >
                        <span className="flex items-center gap-3 text-[14px]">
                          <input type="radio" name="delivery" checked={delivery === o.id} onChange={() => setDelivery(o.id)} />
                          {o.name} <span className="text-mute">· {o.term}</span>
                        </span>
                        <span className="text-[14px]">{sum >= FREE_DELIVERY_FROM || !o.price ? "0 ₽" : rub(o.price)}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>
                <button type="button" onClick={() => setCheckout(false)} className="label w-fit text-mute underline underline-offset-4">
                  ← Назад к корзине
                </button>
              </form>
            )}
          </div>
          <aside className="lg:col-span-4">
            <div className="border border-line p-5 lg:sticky lg:top-20">
              <dl className="space-y-2 text-[14px]">
                <div className="flex justify-between">
                  <dt className="text-mute">Товары ({count})</dt>
                  <dd>{rub(sum)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-mute">Доставка</dt>
                  <dd>{deliveryPrice ? rub(deliveryPrice) : "0 ₽"}</dd>
                </div>
                <div className="flex justify-between border-t border-line pt-3 text-[18px]">
                  <dt>Итого</dt>
                  <dd>{rub(total)}</dd>
                </div>
              </dl>
              {checkout ? (
                <button type="submit" form="order" disabled={sending} className="label mt-5 h-12 w-full border border-ink hover:bg-ink hover:text-paper disabled:opacity-60">
                  {sending ? "Отправка…" : "Оформить заказ"}
                </button>
              ) : (
                <button onClick={() => setCheckout(true)} className="label mt-5 h-12 w-full border border-ink hover:bg-ink hover:text-paper">
                  Перейти к оформлению
                </button>
              )}
              <p className="mt-3 text-[12px] text-mute">Демо: оплата не подключена.</p>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
