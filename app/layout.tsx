import type { Metadata } from "next";
import { Geist_Mono, Inter, Literata } from "next/font/google";
import "./globals.css";

const display = Literata({
  variable: "--font-literata",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const sans = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const mono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Vynl Player — Sua música, sem nuvem",
  description:
    "Player de música grátis, sem anúncios e sem conta. Baixe para Android (nativo em Flutter e PWA) ou rode a versão web com PHP + SQLite.",
  openGraph: {
    title: "Vynl Player — Sua música, sem nuvem",
    description:
      "Player de música offline para Android e web. Grátis, sem conta e sem anúncios.",
    type: "website",
    locale: "pt_BR",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="pt-BR"
      className={`${display.variable} ${sans.variable} ${mono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-paper font-sans text-ink">
        {children}
      </body>
    </html>
  );
}
