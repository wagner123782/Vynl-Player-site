import Image from "next/image";
import { IconDownload } from "./icons";

const links = [
  { href: "#download", label: "Downloads" },
  { href: "#recursos", label: "Recursos" },
  { href: "#galeria", label: "Galeria" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b-2 border-ink bg-paper/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-4 sm:px-6">
        <a
          href="#"
          aria-label="Vynl Player — início"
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
          className="hidden items-center gap-6 md:flex"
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

        <a
          href="#download"
          className="inline-flex shrink-0 items-center gap-2 rounded-md border-2 border-ink bg-ink px-3.5 py-2 text-[13px] font-semibold text-paper shadow-[3px_3px_0_0_var(--color-pink)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-violet hover:shadow-[5px_5px_0_0_var(--color-pink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink active:translate-y-0 active:shadow-none sm:px-4"
        >
          <IconDownload className="h-4 w-4" />
          Baixar
        </a>
      </div>
    </header>
  );
}
