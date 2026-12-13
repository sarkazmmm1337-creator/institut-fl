// Презентационная SPA-сборка (для публикации одним артефактом). Те же представления, маршруты на #хеше.
import { createRoot } from "react-dom/client";
import { useEffect, useState } from "react";
import { Shell } from "@/components/shell";
import { HomeView } from "@/views/home";
import { ArchiveView, CatalogView } from "@/views/archive";
import { ProductView, NotFoundView } from "@/views/product";
import { CartView } from "@/views/cart";
import { AboutView, InfoView, ContactsView } from "@/views/info";
import { PRODUCTS } from "@/data/products";
import { hashToPath } from "./link";

const PAGES: Record<string, { el: () => React.ReactElement; title: string }> = {
  "/": { el: () => <HomeView />, title: "Институт фальшивых лиц" },
  "/men": { el: () => <CatalogView section="men" />, title: "Мужское" },
  "/women": { el: () => <CatalogView section="women" />, title: "Женское" },
  "/archive": { el: () => <ArchiveView />, title: "Архив" },
  "/cart": { el: () => <CartView />, title: "Корзина" },
  "/about": { el: () => <AboutView />, title: "О бренде" },
  "/info": { el: () => <InfoView />, title: "Доставка и возврат" },
  "/contacts": { el: () => <ContactsView />, title: "Контакты" },
};

function known(path: string) {
  return !!PAGES[path] || path.startsWith("/item/");
}

function App() {
  const [path, setPath] = useState(() => {
    const p = hashToPath(location.hash);
    return known(p) ? p : "/";
  });
  useEffect(() => {
    const on = () => {
      const p = hashToPath(location.hash);
      if (!known(p)) return; // якоря внутри страницы (#main) не меняют маршрут
      setPath(p);
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);
  let view: React.ReactElement;
  let title = "Институт фальшивых лиц";
  if (path.startsWith("/item/")) {
    const slug = path.slice(6);
    const p = PRODUCTS.find((x) => x.slug === slug);
    view = p ? <ProductView slug={slug} /> : <NotFoundView />;
    if (p) title = `${p.name} — ИФЛ`;
  } else if (PAGES[path]) {
    view = PAGES[path].el();
    if (path !== "/") title = `${PAGES[path].title} — Институт фальшивых лиц`;
  } else view = <NotFoundView />;
  useEffect(() => {
    document.title = title;
  }, [title]);
  return <Shell key={path === "/" ? "home" : "page"}><div key={path}>{view}</div></Shell>;
}

createRoot(document.getElementById("root")!).render(<App />);
