import type { Metadata } from "next";
import { CatalogView } from "@/views/archive";
export const metadata: Metadata = { title: "Женское", description: "Женское — Институт фальшивых лиц.", alternates: { canonical: "/women/" } };
export default function Page() {
  return <CatalogView section="women" />;
}
