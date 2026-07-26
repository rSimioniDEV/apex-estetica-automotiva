import type { Metadata } from "next";
import { Syne, Outfit } from "next/font/google";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import "./globals.css";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["700", "800"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "APEX Estética Automotiva | Curitiba, PR",
  description:
    "Estética automotiva de alta performance em Curitiba. Lavagem premium, polimento técnico, vitrificação cerâmica e higienização interna. Agende pelo WhatsApp.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      data-scroll-behavior="smooth"
      className={`${syne.variable} ${outfit.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-ink font-body text-paper antialiased">
        {children}
        <WhatsAppButton phone="5541999998888" />
      </body>
    </html>
  );
}
