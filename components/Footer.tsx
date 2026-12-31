import Image from "next/image";
import { appRelease, nativeRelease, webRelease } from "@/lib/releases";

const links = [
  { href: "#download", label: "Downloads" },
  { href: "#recursos", label: "Recursos" },
  { href: webRelease.repository, label: "Web no GitHub" },
  { href: appRelease.repository, label: "PWA no GitHub" },
  { href: nativeRelease.repository, label: "Nativo no GitHub" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t-2 border-ink bg-ink text-paper">
      <div className="mx-auto flex max-w-5xl flex-col gap-8 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div>
          <a
            href="#"
            aria-label="Vynl Player — início"
            className="group inline-flex items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper"
          >
            <span className="flex rotate-[-2deg] items-center justify-center rounded-lg border-2 border-paper bg-white p-1.5 shadow-[2px_2px_0_0_var(--color-paper)] transition-transform duration-300 group-hover:rotate-0">
              <Image
                src="/logo/logo-mark.png"
                alt=""
                width={1018}
                height={501}
                sizes="(min-width: 640px) 62px, 54px"
                className="h-7 w-auto sm:h-8"
              />
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-[17px] font-extrabold tracking-tight text-paper">
                Vynl
              </span>
              <span className="mt-1 font-mono text-[9px] font-bold uppercase tracking-[0.3em] text-paper/60">
                Player
              </span>
            </span>
          </a>
          <p className="mt-4 font-display text-sm italic text-paper/70">
            Sua música, sem nuvem.
          </p>
        </div>

        <nav
          aria-label="Links do rodapé"
          className="flex max-w-md flex-wrap gap-x-6 gap-y-2.5 text-sm font-medium text-paper/75"
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target={link.href.startsWith("#") ? undefined : "_blank"}
              rel={link.href.startsWith("#") ? undefined : "noopener noreferrer"}
              className="w-fit underline-offset-4 transition duration-200 hover:text-paper hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
      <p
        aria-hidden
        className="pointer-events-none -mb-3 select-none text-center font-display text-[clamp(5rem,18vw,12rem)] font-extrabold leading-[0.8] tracking-tighter text-paper/10 sm:-mb-5"
      >
        VYNL
      </p>
    </footer>
  );
}
