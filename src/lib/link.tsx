"use client";
// Next.js-версия ссылки. В презентационной SPA-сборке этот модуль подменяется на src/spa/link.tsx.
import NextLink from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";

type Props = { href: string; children: ReactNode } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href">;

export function A({ href, children, ...rest }: Props) {
  return (
    <NextLink href={href} {...rest}>
      {children}
    </NextLink>
  );
}

export const isSpa = false;

import { usePathname } from "next/navigation";
export function usePath() {
  const p = usePathname() || "/";
  return p.length > 1 ? p.replace(/\/+$/, "") : p;
}
