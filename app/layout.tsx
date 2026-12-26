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
  title: "Vynl Player — Player de música para web e celular",
  description:
    "Player de música sem anúncios para navegador e celular. Versão web em PHP + SQLite com upload, YouTube Music e download via yt-dlp; app offline PWA + Android com biblioteca local, 23 temas e sem conta ou nuvem.",
  openGraph: {
    title: "Vynl Player — Player de música para web e celular",
    description:
      "Duas versões, o mesmo player: rode o Vynl no seu servidor com PHP + SQLite ou leve a biblioteca offline no celular como PWA e app Android. Sem conta, sem nuvem.",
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
