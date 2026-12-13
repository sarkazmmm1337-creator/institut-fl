import type { Metadata } from "next";
import { AboutView } from "@/views/info";
export const metadata: Metadata = { title: "О бренде", description: "Институт фальшивых лиц — российский бренд одежды.", alternates: { canonical: "/about/" } };
export default function Page() {
  return <AboutView />;
}
