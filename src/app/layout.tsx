import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { LanguageProvider } from "@/context/LanguageContext";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "昆明东来汽配 | 原厂拆车件 · 品质保障 · 全球发货",
  description:
    "昆明东来汽配 — 专注别克、雪佛兰、凯迪拉克原厂拆车件。库存50万+件，支持国内批发及海外出口。发动机、变速箱、底盘件、车身件、电器件一站式采购。",
  keywords:
    "汽配, 拆车件, 别克配件, 雪佛兰配件, 凯迪拉克配件, 昆明汽配, 原厂配件, auto parts, Buick parts, Chevrolet parts, Cadillac parts",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
