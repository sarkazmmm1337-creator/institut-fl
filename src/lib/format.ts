export const rub = (n: number) => new Intl.NumberFormat("ru-RU").format(n).replace(/ /g, " ") + " ₽";
export const pad = (n: number, l = 2) => String(n).padStart(l, "0");
