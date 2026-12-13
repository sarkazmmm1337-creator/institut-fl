import type { Metadata } from "next";
import { ArchiveView } from "@/views/archive";
export const metadata: Metadata = { title: "Архив", description: "Прошлые выпуски Института фальшивых лиц.", alternates: { canonical: "/archive/" } };
export default function Page() {
  return <ArchiveView />;
}
