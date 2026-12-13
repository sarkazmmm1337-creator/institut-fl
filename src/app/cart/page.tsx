import type { Metadata } from "next";
import { CartView } from "@/views/cart";
export const metadata: Metadata = { title: "Корзина", description: "Корзина и оформление заказа.", alternates: { canonical: "/cart/" } };
export default function Page() {
  return <CartView />;
}
