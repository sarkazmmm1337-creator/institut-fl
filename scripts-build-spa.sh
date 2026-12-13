#!/usr/bin/env bash
# Сборка презентационной версии одним артефактом: spa-dist/index.html + app.js + app.css + img/
set -euo pipefail
cd "$(dirname "$0")"
rm -rf spa-dist && mkdir -p spa-dist
npx esbuild src/spa/main.tsx --bundle --minify --format=iife --target=es2020 \
  --jsx=automatic --alias:@/lib/link=./src/spa/link.tsx --alias:@=./src \
  --define:process.env.NEXT_PUBLIC_BASE='""' --define:process.env.NODE_ENV='"production"' \
  --outfile=spa-dist/app.js
npx @tailwindcss/cli -i src/app/globals.css -o spa-dist/app.css --minify

cp public/favicon.svg spa-dist/
cat > spa-dist/index.html <<'HTML'
<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Институт фальшивых лиц</title>
<meta name="claude:search" content="Каркас интернет-магазина бренда одежды «Институт фальшивых лиц»: главная, каталог с фильтрами, карточка товара, корзина и оформление. Минималистичный вайрфрейм с серыми плейсхолдерами вместо фото. Прототип e-commerce сайта.">
<meta name="description" content="Институт фальшивых лиц — каркас интернет-магазина.">
<link rel="icon" href="favicon.svg">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Tinos:ital,wght@0,400;0,700;1,400&display=swap">
<link rel="stylesheet" href="app.css">
</head>
<body>
<div id="root"><div style="min-height:100vh;display:flex;align-items:center;justify-content:center;font:12px monospace;letter-spacing:.1em;text-transform:uppercase;background:#fff;color:#1a1917">Загрузка…</div></div>
<script src="app.js"></script>
</body>
</html>
HTML
du -sh spa-dist
