import {
  IconArrowRight,
  IconDownload,
  IconGlobe,
  IconList,
  IconMusicNote,
  IconPause,
  IconSparkles,
  IconStar,
} from "../icons";

const formats = [
  { label: "MP3", tone: "bg-white text-ink" },
  { label: "M4A", tone: "bg-sky text-ink" },
  { label: "FLAC", tone: "bg-pink text-ink" },
  { label: "WAV", tone: "bg-butter text-ink" },
  { label: "OGG", tone: "bg-violet text-paper" },
  { label: "Opus", tone: "bg-ink text-paper" },
];

const highlights = [
  {
    icon: <IconMusicNote className="h-5 w-5" />,
    tone: "bg-lime",
    title: "Biblioteca automática",
    text: "Na web, arquivos e metadados ficam em SQLite no seu servidor; no app, as pastas do aparelho são indexadas no próprio dispositivo.",
  },
  {
    icon: <IconList className="h-5 w-5" />,
    tone: "bg-sky",
    title: "Fila e modos de reprodução",
    text: "Fila, aleatório, repetição, favoritas e histórico nas duas versões — com playlists no app e no YouTube Music da web.",
  },
  {
    icon: <IconGlobe className="h-5 w-5" />,
    tone: "bg-butter",
    title: "Web e celular",
    text: "Rode no navegador com PHP + SQLite (ou Docker) ou leve o app offline como PWA instalável e Android via Capacitor.",
  },
];

const covers = [
  {
    title: "Horizonte Sonoro",
    artist: "Banda do Aparelho",
    playing: true,
    art: (
      <div className="relative h-full w-full bg-ink text-paper">
        <span className="absolute left-3 top-2 font-mono text-[8px] font-bold uppercase tracking-[0.18em] text-paper/60">
          Lado A
        </span>
        <span className="absolute inset-0 flex items-center justify-center font-display text-4xl font-extrabold tracking-tight">
          HS
        </span>
        <span
          aria-hidden
          className="absolute right-3 top-3 h-6 w-6 animate-[vinyl_18s_linear_infinite] rounded-full border border-paper/60"
          style={{
            background:
              "repeating-radial-gradient(circle at center, #191919 0px, #191919 1px, #f2ede1 1.5px, #191919 2px)",
          }}
        />
      </div>
    ),
  },
  {
    title: "Fita 03",
    artist: "Coletânea",
    art: (
      <div className="relative h-full w-full bg-pink">
        <span className="absolute left-3 top-2 font-mono text-[8px] font-bold uppercase tracking-[0.18em] text-ink/60">
          Mix
        </span>
        <span className="absolute inset-0 flex items-center justify-center font-display text-4xl font-extrabold tracking-tight text-ink">
          03
        </span>
        <span
          aria-hidden
          className="absolute inset-x-3 bottom-3 h-0.5 bg-ink/40"
        />
      </div>
    ),
  },
  {
    title: "Lado B",
    artist: "Sessões de casa",
    art: (
      <div className="relative h-full w-full bg-butter">
        <IconStar
          aria-hidden
          className="absolute -right-2 -top-2 h-12 w-12 rotate-12 text-ink/20"
        />
        <span className="absolute bottom-2 left-3 font-display text-3xl font-extrabold italic leading-none text-ink">
          B
        </span>
        <span className="absolute right-3 top-2 font-mono text-[8px] font-bold uppercase tracking-[0.18em] text-ink/60">
          Fita
        </span>
      </div>
    ),
  },
  {
    title: "Ao Vivo",
    artist: "Gravação crua",
    art: (
      <div className="relative h-full w-full border-ink bg-white bg-dots">
        <span className="absolute inset-x-0 top-1/2 -translate-y-1/2 bg-ink py-1 text-center font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-paper">
          Ao vivo
        </span>
      </div>
    ),
  },
];

function PhoneMockup() {
  return (
    <div className="relative mx-auto w-[285px] sm:w-[310px]">
      <div
        aria-hidden
        className="absolute -inset-5 -z-10 hidden rotate-[-3deg] rounded-xl border-2 border-ink bg-violet-soft sm:block"
      />
      <div className="relative rotate-[1.5deg] rounded-[2.2rem] border-2 border-ink bg-white p-3 shadow-[8px_8px_0_0_var(--color-ink)] transition-transform duration-500 hover:rotate-0">
        <div className="overflow-hidden rounded-[1.6rem] border-2 border-ink bg-paper">
          <div className="flex items-center justify-between border-b border-ink/20 px-5 py-2 font-mono text-[9px] font-bold text-ink">
            <span>9:41</span>
            <span className="flex items-center gap-1.5">
              Wi-Fi
              <span
                aria-hidden
                className="flex h-2 w-4 items-center rounded-[2px] border border-ink p-[1px]"
              >
                <span className="h-full w-full bg-ink" />
              </span>
            </span>
          </div>

          <div className="flex items-end justify-between px-5 pb-3 pt-4">
            <div>
              <p className="font-mono text-[8px] font-bold uppercase tracking-[0.2em] text-ash">
                Sua biblioteca
              </p>
              <p className="mt-1 font-display text-[27px] font-extrabold leading-none tracking-tight text-ink">
                Biblioteca
              </p>
            </div>
            <span
              aria-hidden
              className="flex h-8 w-8 items-center justify-center rounded-md border-2 border-ink bg-white font-mono text-sm font-bold text-ink shadow-[2px_2px_0_0_var(--color-ink)]"
            >
              ≡
            </span>
          </div>

          <div className="grid grid-cols-2 gap-x-3 gap-y-3 px-5">
            {covers.map((cover) => (
              <div key={cover.title} className="min-w-0">
                <div className="relative aspect-[4/3] overflow-hidden rounded-md border-2 border-ink">
                  {cover.art}
                  {cover.playing ? (
                    <span className="absolute bottom-1.5 left-1.5 rounded-sm border border-ink bg-white px-1.5 py-0.5 font-mono text-[7px] font-bold uppercase tracking-[0.12em] text-ink">
                      Tocando
                    </span>
                  ) : null}
                </div>
                <p className="mt-1.5 truncate font-display text-[11px] font-bold leading-tight text-ink">
                  {cover.title}
                </p>
                <p className="mt-0.5 truncate font-mono text-[8px] text-ash">
                  {cover.artist}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-4 flex items-center gap-3 border-t-2 border-ink bg-white px-4 py-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border-2 border-ink bg-ink font-display text-sm font-extrabold text-paper">
              HS
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate font-display text-[13px] font-bold leading-tight text-ink">
                Horizonte Sonoro
              </p>
              <div className="mt-1.5 flex items-center gap-2">
                <span className="h-1.5 flex-1 overflow-hidden rounded-full border border-ink bg-paper">
                  <span className="block h-full w-2/3 bg-ink" />
                </span>
                <span className="font-mono text-[8px] font-bold tabular-nums text-ash">
                  2:24
                </span>
              </div>
            </div>
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border-2 border-ink bg-white text-ink shadow-[2px_2px_0_0_var(--color-ink)]">
              <IconPause className="h-3.5 w-3.5" />
            </span>
          </div>
        </div>
      </div>

      <div className="absolute -left-2 -top-10 hidden -rotate-3 sm:block">
        <div className="flex animate-[float_5s_ease-in-out_infinite] items-center gap-2 rounded-md border-2 border-ink bg-ink px-3.5 py-2.5 text-paper shadow-[3px_3px_0_0_var(--color-pink)]">
          <IconSparkles className="h-4 w-4 shrink-0" />
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.1em]">
              Funciona offline
            </p>
            <p className="font-display text-[11px] italic text-paper/70">
              modo avião ligado
            </p>
          </div>
        </div>
      </div>
      <div className="absolute -bottom-10 right-0 hidden rotate-3 sm:block">
        <div
          className="animate-[float_5s_ease-in-out_infinite] rounded-md border-2 border-ink bg-white px-3.5 py-2.5 shadow-[3px_3px_0_0_var(--color-ink)]"
          style={{ animationDelay: "1.2s" }}
        >
          <p className="font-display text-sm font-bold text-ink">23 temas</p>
          <p className="mt-0.5 font-mono text-[9px] text-ash">
            Ajustes → Aparência
          </p>
        </div>
      </div>
      <IconStar
        className="absolute -right-6 -top-6 h-8 w-8 rotate-12 text-ink/25"
        aria-hidden
      />
      <IconStar
        className="absolute -bottom-5 -left-4 hidden h-7 w-7 -rotate-12 text-ink/20 sm:block"
        aria-hidden
      />
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-grid">
      <IconStar
        className="pointer-events-none absolute left-[46%] top-10 hidden h-8 w-8 rotate-12 text-ink/15 lg:block"
        aria-hidden
      />
      <IconStar
        className="pointer-events-none absolute right-[6%] top-20 hidden h-6 w-6 -rotate-12 text-ink/15 lg:block"
        aria-hidden
      />

      <div className="relative mx-auto grid max-w-5xl gap-14 px-4 pb-16 pt-12 sm:px-6 sm:pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-12 lg:pb-20 lg:pt-20">
        <div>
          <span className="inline-flex -rotate-1 items-center gap-2 rounded-md border-2 border-ink bg-white px-3.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-ink shadow-[2px_2px_0_0_var(--color-ink)]">
            <span aria-hidden className="h-1.5 w-1.5 bg-ink" />
            Player web e mobile · sem anúncios
          </span>
          <h1 className="mt-7 font-display text-[3.6rem] font-extrabold leading-[0.9] tracking-[-0.045em] text-ink sm:text-7xl lg:text-[5.4rem]">
            <span className="block">Vynl</span>
            <span className="mt-3 block w-fit bg-ink px-3 pb-1.5 pt-0.5 text-paper shadow-[5px_5px_0_0_var(--color-pink)]">
              Player
            </span>
          </h1>
          <p className="mt-7 max-w-xl text-base leading-7 text-ash sm:text-lg sm:leading-8">
            Sua música, do seu jeito — no navegador ou no celular. O{" "}
            <strong className="font-semibold text-ink">Vynl</strong> é um player
            de música livre de anúncios, interrupções e distrações, com duas
            versões: a{" "}
            <span className="rounded-md border-2 border-ink bg-white px-1.5 py-0.5 font-mono text-[13px] font-bold text-ink">
              web
            </span>
            , para rodar no seu servidor com PHP e SQLite, e o{" "}
            <span className="rounded-md border-2 border-ink bg-ink px-1.5 py-0.5 font-mono text-[13px] font-bold text-paper">
              app
            </span>
            , para levar a biblioteca 100% offline no aparelho. Arquivos, capas,
            playlists, curtidas, histórico, fila e preferências ficam com você.
            Sem contas e sem nuvem: apenas você e sua música.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#download-app"
              className="inline-flex items-center gap-2 rounded-md border-2 border-ink bg-ink px-6 py-3.5 text-sm font-semibold text-paper shadow-[4px_4px_0_0_var(--color-pink)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_0_var(--color-pink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink active:translate-y-0 active:shadow-none"
            >
              <IconDownload className="h-4 w-4" />
              Baixar o app
            </a>
            <a
              href="#download-web"
              className="group inline-flex items-center gap-2 rounded-md border-2 border-ink bg-white px-6 py-3.5 text-sm font-semibold text-ink shadow-[4px_4px_0_0_var(--color-ink)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-butter hover:shadow-[6px_6px_0_0_var(--color-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink active:translate-y-0 active:shadow-none"
            >
              Baixar versão web
              <IconArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </a>
          </div>
          <div className="mt-10">
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-ash">
              Formatos compatíveis
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {formats.map((f) => (
                <span
                  key={f.label}
                  className={`rounded-md border-2 border-ink px-2.5 py-1 font-mono text-[11px] font-bold shadow-[2px_2px_0_0_var(--color-ink)] ${f.tone}`}
                >
                  {f.label}
                </span>
              ))}
            </div>
          </div>
        </div>
        <PhoneMockup />
      </div>

      <div className="relative border-t-2 border-ink">
        <div className="mx-auto grid max-w-5xl gap-4 px-4 py-10 sm:px-6 md:grid-cols-3">
          {highlights.map((item) => (
            <article
              key={item.title}
              className="flex items-start gap-3.5 rounded-lg border-2 border-ink bg-white p-4 shadow-[3px_3px_0_0_var(--color-ink)]"
            >
              <span
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-md border-2 border-ink text-ink shadow-[2px_2px_0_0_var(--color-ink)] ${item.tone}`}
              >
                {item.icon}
              </span>
              <div>
                <h2 className="font-display text-[15px] font-bold leading-snug tracking-tight text-ink">
                  {item.title}
                </h2>
                <p className="mt-1.5 text-sm leading-6 text-ash">
                  {item.text}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
