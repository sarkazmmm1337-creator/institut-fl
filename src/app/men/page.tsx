import type { Metadata } from "next";
import { CatalogView } from "@/views/archive";
export const metadata: Metadata = { title: "Мужское", description: "Мужское — Институт фальшивых лиц.", alternates: { canonical: "/men/" } };
export default function Page() {
  return <CatalogView section="men" />;
}
