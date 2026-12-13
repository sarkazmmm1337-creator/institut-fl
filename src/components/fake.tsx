// Фирменный приём: одна кириллическая буква в слове подменена латинским двойником.
// Скринридер читает правильный текст; при наведении на родителя (.swap-host / ссылка) подмена «снимается».
const MAP: Record<string, string> = {
  А: "A", В: "B", Е: "E", К: "K", М: "M", Н: "H", О: "O", Р: "P", С: "C", Т: "T", Х: "X", И: "N", У: "Y",
  Я: "R", Л: "Λ", Д: "D",
  я: "r", л: "λ", д: "d",
  а: "a", в: "b", е: "e", к: "k", м: "m", н: "h", о: "o", р: "p", с: "c", т: "t", х: "x", и: "n", у: "y",
};

// Заметные «двойники» в порядке приоритета; остальные (А→A, Е→E…) почти невидимы — запасной вариант.
const VISIBLE = "ИиЯяЛлДдУу";

// Детерминированно: сначала заметная подмена, иначе ближайшая к середине слова (не первая буква).
function pick(t: string, at?: number) {
  if (at !== undefined) return at;
  for (const ch of VISIBLE) {
    const i = t.indexOf(ch, 1);
    if (i > 0) return i;
  }
  const mid = (t.length - 1) / 2;
  let best = -1;
  for (let i = 1; i < t.length; i++) {
    if (!MAP[t[i]]) continue;
    if (best < 0 || Math.abs(i - mid) < Math.abs(best - mid)) best = i;
  }
  return best;
}

export function F({ t, at }: { t: string; at?: number }) {
  const i = pick(t, at);
  if (i < 0) return <>{t}</>;
  return (
    <>
      <span className="sr-only">{t}</span>
      <span aria-hidden="true">
        {t.slice(0, i)}
        <span className="fake">
          <span className="fake-a" lang="en">{MAP[t[i]]}</span>
          <span className="fake-b">{t[i]}</span>
        </span>
        {t.slice(i + 1)}
      </span>
    </>
  );
}

// Название бренда целиком «фальшивое»: все И → N, У → Y. При наведении буквы
// возвращаются к настоящим по одной, слева направо (задержка через --d).
const BRAND_SWAP: Record<string, string> = { И: "N", У: "Y" };

export function BrandName({ text = "Институт фальшивых лиц", split = false, step = 110 }: { text?: string; split?: boolean; step?: number }) {
  const up = text.toUpperCase();
  let k = 0;
  const words = up.split(" ");
  return (
    <span className="brand-swap" aria-label={text} role="img">
      {words.map((w, wi) => (
        <span key={wi} className={split && wi === 0 ? "block sm:inline" : ""} aria-hidden="true">
          {[...w].map((ch, i) => {
            const alt = BRAND_SWAP[ch];
            if (!alt) return <span key={i}>{ch}</span>;
            const d = k++ * step;
            return (
              <span key={i} className="bx" style={{ ["--d" as string]: `${d}ms` }}>
                <span className="bx-a" lang="en">{alt}</span>
                <span className="bx-b">{ch}</span>
              </span>
            );
          })}
          {wi < words.length - 1 ? " " : ""}
        </span>
      ))}
    </span>
  );
}
