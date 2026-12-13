import type { Metadata } from "next";
import { ContactsView } from "@/views/info";
export const metadata: Metadata = { title: "Контакты", description: "Связаться с Институтом фальшивых лиц.", alternates: { canonical: "/contacts/" } };
export default function Page() {
  return <ContactsView />;
}
