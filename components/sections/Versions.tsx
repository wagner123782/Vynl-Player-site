import { IconArrowRight, IconCheck, IconGlobe, IconSmartphone } from "../icons";
import SectionHeading from "../ui/SectionHeading";

const versions = [
  {
    icon: <IconGlobe className="h-5 w-5" />,
    index: "01",
    name: "Versão Web",
    tagline: "No navegador, no seu servidor",
    description:
      "Rode o Vynl no seu computador ou servidor com PHP e SQLite. A biblioteca, o YouTube e o YouTube Music ficam em uma interface completa, feita para usar no navegador.",
    highlights: [
      "Upload de arquivos ou sincronização da pasta public/musics",
      "YouTube com player interno e download em MP3 via yt-dlp",
      "YouTube Music com playlists, curtidas, histórico e rádios",
      "23 temas, fundo personalizado e personagens/GIFs flutuando",
    ],
    stack: "PHP 8+ · SQLite · Docker opcional",
    action: { href: "#web", label: "Como rodar a versão web" },
    tone: "bg-sky-soft",
    iconTone: "bg-sky",
  },
  {
    icon: <IconSmartphone className="h-5 w-5" />,
    index: "02",
    name: "App",
    tagline: "Offline no celular",
    description:
      "PWA instalável e app Android via Capacitor. Tudo fica no aparelho — arquivos, capas, biblioteca, playlists, curtidas e ajustes — e continua funcionando sem internet.",
    highlights: [
      "Varredura automática de pastas do aparelho (SAF e File System Access)",
      "Biblioteca no dispositivo com IndexedDB + localStorage",
      "Reprodução em segundo plano e controles na tela de bloqueio",
      "Busca no YouTube pela API oficial e downloads do Internet Archive",
    ],
    stack: "PWA · Android · Capacitor",
    action: { href: "#app", label: "Como rodar o app" },
    tone: "bg-lime-soft",
    iconTone: "bg-lime",
  },
];

export default function Versions() {
  return (
    <section
      id="versoes"
      className="scroll-mt-24 border-t-2 border-ink bg-paper py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Duas versões"
            tone="violet"
            title="O mesmo player, do navegador ao bolso"
            description="O Vynl nasceu para ser livre: escolha a versão web, para rodar no seu servidor, ou o app, para ouvir offline no celular. As duas dividem a mesma base de player, organização e temas."
          />
          <p className="w-fit shrink-0 -rotate-1 rounded-md border-2 border-ink bg-butter px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-ink shadow-[2px_2px_0_0_var(--color-ink)]">
            Web + App · sem conta
          </p>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {versions.map((version) => (
            <article
              key={version.name}
              className={`flex flex-col rounded-xl border-2 border-ink p-7 shadow-[6px_6px_0_0_var(--color-ink)] transition duration-200 hover:-translate-y-1 hover:shadow-[9px_9px_0_0_var(--color-ink)] sm:p-9 ${version.tone}`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`flex h-11 w-11 items-center justify-center rounded-lg border-2 border-ink text-ink shadow-[2px_2px_0_0_var(--color-ink)] ${version.iconTone}`}
                >
                  {version.icon}
                </span>
                <span className="font-display text-5xl font-extrabold leading-none tracking-tight text-ink/15">
                  {version.index}
                </span>
              </div>
              <p className="mt-6 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-ash">
                {version.tagline}
              </p>
              <h3 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
                {version.name}
              </h3>
              <p className="mt-3 text-sm leading-6 text-ash">
                {version.description}
              </p>
              <ul className="mt-6 space-y-3">
                {version.highlights.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 border-ink bg-white">
                      <IconCheck className="h-3 w-3" />
                    </span>
                    <span className="text-sm leading-6 text-ink/80">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-8">
                <p className="border-t-2 border-dashed border-ink/25 pt-5 font-mono text-xs font-bold text-ash">
                  {version.stack}
                </p>
                <a
                  href={version.action.href}
                  className="group mt-4 inline-flex items-center gap-2 rounded-md border-2 border-ink bg-white px-4 py-2 text-sm font-semibold text-ink shadow-[3px_3px_0_0_var(--color-ink)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-ink hover:text-paper hover:shadow-[5px_5px_0_0_var(--color-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                >
                  {version.action.label}
                  <IconArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
