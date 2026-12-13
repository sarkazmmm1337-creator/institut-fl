import type { Metadata } from "next";
import { InfoView } from "@/views/info";
export const metadata: Metadata = { title: "Доставка и возврат", description: "Доставка по России и условия возврата.", alternates: { canonical: "/info/" } };
export default function Page() {
  return <InfoView />;
}
