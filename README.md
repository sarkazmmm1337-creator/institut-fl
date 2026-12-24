# Институт фальшивых лиц — сайт-магазин

Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · Motion · Lucide · Zustand.

## Запуск
    npm install
    npm run dev          # http://localhost:3000
    npm run build        # статический экспорт в out/
    ./scripts-build-spa.sh  # презентационная сборка одним артефактом в spa-dist/ (маршруты на #хеше)

## Структура
- src/data/products.ts — 12 форм выпуска 001 из бренд-бука и размерная сетка (замеров пока нет)
- src/views/* — представления страниц (общие для Next и SPA)
- src/app/* — маршруты Next.js, метаданные, sitemap, robots, JSON-LD
- src/components/* — шапка, подвал, знаки бренда, карточки, анимации
- src/lib/cart.ts — корзина (опись), localStorage
- src/lib/checkout.ts — точка интеграции заказа и оплаты (сейчас демо: ничего не отправляет)
- Изображения: серые плейсхолдеры (компонент Placeholder в src/components/shell.tsx)

Оплата не подключена намеренно. Для запуска: API заказов + серверная интеграция платёжного шлюза в src/lib/checkout.ts.
