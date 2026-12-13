// SPA-версия ссылки: маршруты превращаются в #хеш (для презентационной сборки-артефакта).
import type { AnchorHTMLAttributes, ReactNode } from "react";

type Props = { href: string; children: ReactNode } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href">;

export function toHash(href: string) {
  const clean = href.replace(/^\/+|\/+$/g, "").replace(/\//g, "-");
  return "#" + (clean || "home");
}

export function A({ href, children, ...rest }: Props) {
  const external = /^https?:/.test(href);
  return (
    <a href={external ? href : toHash(href)} {...rest}>
      {children}
    </a>
  );
}

export const isSpa = true;

import { useEffect, useState } from "react";
export function hashToPath(h: string) {
  const v = h.replace(/^#/, "");
  if (!v || v === "home") return "/";
  if (v.startsWith("item-")) return "/item/" + v.slice(5);
  return "/" + v;
}
export function usePath() {
  const [p, setP] = useState(() => (typeof location === "undefined" ? "/" : hashToPath(location.hash)));
  useEffect(() => {
    const on = () => setP(hashToPath(location.hash));
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);
  return p;
}
