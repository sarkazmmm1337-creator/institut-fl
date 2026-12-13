"use client";
import { useState, type FormEvent, type ReactNode } from "react";
import { rub } from "@/lib/format";
import { DELIVERY, FREE_DELIVERY_FROM } from "@/lib/checkout";
import { Placeholder } from "@/components/shell";

function Page({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="px-4 py-8 md:px-6 md:py-10">
      <h1 className="h-display text-[22px] md:text-[28px]">{title}</h1>
      <div className="mt-6">{children}</div>
    </div>
  );
}

export function AboutView() {
  return (
    <Page title="О бренде">
      <div className="grid gap-6 md:grid-cols-2 md:gap-10">
        <Placeholder className="aspect-[4/3]" label="Визуал бренда" />
        <div className="max-w-lg space-y-4 text-[15px] text-ink/85">
          <p>
            Институт фальшивых лиц — российский бренд одежды для тех, кто устал от социальных ролей, чужих ожиданий и
            необходимости что-то изображать.
          </p>
          <p>Эстетика — российский андеграунд 2017 года в современной интерпретации.</p>
          <p className="h-display pt-2 text-[22px]">Ты можешь больше ничего не изображать.</p>
        </div>
      </div>
    </Page>
  );
}

export function InfoView() {
  return (
    <Page title="Доставка и возврат">
      <div className="grid gap-10 md:grid-cols-2">
        <section>
          <h2 className="label mb-3 text-mute">Доставка</h2>
          <ul className="border-t border-line">
            {DELIVERY.map((d) => (
              <li key={d.id} className="flex justify-between gap-4 border-b border-line py-3 text-[14px]">
                <span>
                  {d.name} <span className="text-mute">· {d.term}</span>
                </span>
                <span>{d.price ? rub(d.price) : "Бесплатно"}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-[13px] text-mute">Бесплатно при заказе от {rub(FREE_DELIVERY_FROM)}.</p>
        </section>
        <section>
          <h2 className="label mb-3 text-mute">Возврат</h2>
          <p className="max-w-md text-[14px] text-ink/85">
            Вернуть товар надлежащего качества можно в течение 14 дней после получения при сохранении бирок и упаковки.
            Деньги возвращаются в течение 10 дней.
          </p>
        </section>
      </div>
    </Page>
  );
}

export function ContactsView() {
  const [state, setState] = useState<"idle" | "ok" | "err">("idle");
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setState(/@/.test(String(fd.get("email"))) && String(fd.get("msg")).trim() ? "ok" : "err");
  };
  return (
    <Page title="Контакты">
      <div className="grid gap-10 md:grid-cols-2">
        <dl className="border-t border-line text-[14px]">
          {[
            ["Email", "hello@example.com"],
            ["Telegram", "@username"],
            ["Город", "Москва"],
          ].map(([k, v]) => (
            <div key={k} className="flex justify-between border-b border-line py-3">
              <dt className="text-mute">{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
        <form onSubmit={onSubmit} noValidate className="space-y-3">
          <label htmlFor="c-email" className="label text-mute">
            Email
          </label>
          <input id="c-email" name="email" type="email" className="h-11 w-full border border-line bg-transparent px-3 text-[16px] outline-none focus:border-ink" />
          <label htmlFor="c-msg" className="label block text-mute">
            Сообщение
          </label>
          <textarea id="c-msg" name="msg" rows={4} className="w-full border border-line bg-transparent p-3 text-[16px] outline-none focus:border-ink" />
          <button className="label h-11 w-full border border-ink hover:bg-ink hover:text-paper">Отправить</button>
          <p className="min-h-[1.2em] text-[12px]" aria-live="polite">
            {state === "ok" && "Демо: сообщение не отправлено."}
            {state === "err" && <span className="text-accent">Заполните email и сообщение.</span>}
          </p>
        </form>
      </div>
    </Page>
  );
}
