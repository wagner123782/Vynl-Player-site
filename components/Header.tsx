"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { IconArrowRight } from "./icons";

const links = [
  { href: "#versoes", label: "Versões" },
  { href: "#funcionalidades", label: "Funcionalidades" },
  { href: "#download", label: "Downloads" },
  { href: "#importar", label: "Importar" },
  { href: "#reproducao", label: "Reprodução" },
  { href: "#privacidade", label: "Privacidade" },
  { href: "#como-rodar", label: "Como rodar" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onChange = () => {
      if (desktop.matches) setOpen(false);
    };
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b-2 border-ink bg-paper/95 backdrop-blur-md">
      <div className="hidden h-6 items-center justify-between border-b border-ink/20 bg-ink px-4 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-paper/70 sm:flex sm:px-6">
        <span className="flex items-center gap-2">
          <span
            aria-hidden
            className="inline-block h-1.5 w-1.5 rounded-full bg-paper/70"
          />
          9:41
        </span>
        <span className="hidden md:inline">Biblioteca · Vynl Player</span>
        <span className="flex items-center gap-3">
          <span>Wi-Fi</span>
          <span className="flex items-center gap-1.5">
            100%
            <span
              aria-hidden
              className="flex h-2.5 w-5 items-center rounded-[2px] border border-paper/60 p-[1px]"
            >
              <span className="h-full w-full bg-paper/80" />
            </span>
          </span>
        </span>
      </div>
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-4 sm:px-6">
        <a
          href="#"
          aria-label="Vynl Player — início"
          onClick={() => setOpen(false)}
          className="group flex shrink-0 items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
        >
          <span className="flex rotate-[-2deg] items-center justify-center rounded-lg border-2 border-ink bg-white p-1.5 shadow-[2px_2px_0_0_var(--color-ink)] transition-transform duration-300 group-hover:rotate-0">
            <Image
              src="/logo/logo-mark.png"
              alt=""
              width={1018}
              height={501}
              sizes="(min-width: 640px) 68px, 60px"
              preload
              className="h-7 w-auto sm:h-8"
            />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-[19px] font-extrabold leading-none tracking-tight text-ink">
              Vynl
            </span>
            <span className="mt-1 font-mono text-[9px] font-bold uppercase tracking-[0.28em] text-ash transition-colors duration-300 group-hover:text-ink">
              Player
            </span>
          </span>
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-5 lg:flex xl:gap-7"
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-1 text-[13px] font-medium text-ash transition-colors duration-200 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
            >
              {link.label}
              <span
                aria-hidden
                className="absolute inset-x-0 -bottom-0.5 h-[3px] origin-left scale-x-0 bg-ink transition-transform duration-300 group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href="#download"
            className="group hidden items-center gap-2 rounded-md border-2 border-ink bg-ink px-4 py-2 text-[13px] font-semibold text-paper shadow-[3px_3px_0_0_var(--color-pink)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-violet hover:shadow-[5px_5px_0_0_var(--color-pink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink active:translate-y-0 active:shadow-none sm:inline-flex"
          >
            Baixar
            <IconArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </a>

          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            onClick={() => setOpen((value) => !value)}
            className="relative flex h-10 w-10 items-center justify-center rounded-md border-2 border-ink bg-white text-ink shadow-[2px_2px_0_0_var(--color-ink)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-butter focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink active:translate-y-0 active:shadow-none lg:hidden"
          >
            <span
              aria-hidden
              className={`absolute h-0.5 w-4 rounded-full bg-ink transition-transform duration-300 ${
                open ? "rotate-45" : "-translate-y-1"
              }`}
            />
            <span
              aria-hidden
              className={`absolute h-0.5 w-4 rounded-full bg-ink transition-transform duration-300 ${
                open ? "-rotate-45" : "translate-y-1"
              }`}
            />
          </button>
        </div>
      </div>

      {open && (
        <div
          id="mobile-nav"
          className="absolute inset-x-0 top-full animate-[menu_0.2s_ease-out] border-b-2 border-ink bg-paper shadow-[0_24px_48px_-24px_rgba(25,25,25,0.35)] lg:hidden"
        >
          <nav
            aria-label="Navegação móvel"
            className="mx-auto flex max-w-5xl flex-col px-4 py-3 sm:px-6"
          >
            {links.map((link, index) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between border-b border-ink/15 py-3 font-display text-lg font-bold tracking-tight text-ink transition-colors duration-200 hover:text-ash focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                {link.label}
                <span className="font-mono text-[11px] font-medium text-ash">
                  0{index + 1}
                </span>
              </a>
            ))}
            <a
              href="#download"
              onClick={() => setOpen(false)}
              className="group my-4 inline-flex items-center justify-center gap-2 rounded-md border-2 border-ink bg-ink px-4 py-3 text-sm font-semibold text-paper shadow-[3px_3px_0_0_var(--color-pink)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[5px_5px_0_0_var(--color-pink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink active:translate-y-0 active:shadow-none"
            >
              Baixar
              <IconArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
