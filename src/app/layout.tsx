import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Shell } from "@/components/shell";

const SITE = "https://institut-fl.ru";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: "Институт фальшивых лиц",
    template: "%s — Институт фальшивых лиц",
  },
  description:
    "Российский бренд одежды. Ты можешь больше ничего не изображать.",
  keywords: ["Институт фальшивых лиц", "ИФЛ", "streetwear", "российский бренд одежды", "oversized", "андеграунд 2017"],
  openGraph: {
    type: "website",
    locale: "ru_RU",
    siteName: "Институт фальшивых лиц",
    
  },
  twitter: { card: "summary_large_image" },
  icons: { icon: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/favicon.svg` },
};

export const viewport: Viewport = { themeColor: "#ffffff", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Tinos:ital,wght@0,400;0,700;1,400&display=swap"
        />
      </head>
      <body>
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
