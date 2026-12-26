import Image from "next/image";

const links = [
  { href: "#versoes", label: "Versões" },
  { href: "#funcionalidades", label: "Funcionalidades" },
  { href: "#download", label: "Downloads" },
  { href: "#biblioteca", label: "Biblioteca" },
  { href: "#importar", label: "Importar" },
  { href: "#reproducao", label: "Reprodução" },
  { href: "#temas", label: "Temas" },
  { href: "#privacidade", label: "Privacidade" },
  { href: "#limitacoes", label: "Limitações" },
  { href: "#como-rodar", label: "Como rodar" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t-2 border-ink bg-ink text-paper">
      <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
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
            <p className="mt-5 text-sm leading-6 text-paper/75">
              Player de música para web e celular. A versão web roda no seu
              servidor com PHP e SQLite; o app leva a biblioteca offline no
              bolso como PWA e Android.
            </p>
          </div>
          <nav
            aria-label="Links do rodapé"
            className="grid grid-cols-2 gap-x-8 gap-y-2.5 sm:grid-cols-3 md:gap-x-10"
          >
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="w-fit text-sm font-medium text-paper/75 underline-offset-4 transition duration-200 hover:text-paper hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper"
              >
                {l.label}
              </a>
            ))}
          </nav>
        </div>
        <div className="mt-10 flex flex-col gap-2 border-t-2 border-paper/15 pt-6 text-xs leading-5 text-paper/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            Versão web{" "}
            <span className="font-mono text-paper/80">PHP + SQLite</span> · App{" "}
            <span className="font-mono text-paper/80">PWA + Android</span> · sem
            conta, sem nuvem
          </p>
          <p>
            No app, downloads restritos a fontes que autorizam (Internet
            Archive). Na web, use o download do YouTube com responsabilidade.
          </p>
        </div>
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
