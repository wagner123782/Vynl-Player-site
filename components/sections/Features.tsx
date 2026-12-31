import {
  IconFolder,
  IconList,
  IconPalette,
  IconShield,
  IconSparkles,
  IconYoutube,
} from "../icons";

const items = [
  {
    icon: <IconFolder className="h-5 w-5" />,
    tone: "bg-lime",
    title: "Biblioteca offline",
    text: "Suas pastas, capas e metadados.",
  },
  {
    icon: <IconList className="h-5 w-5" />,
    tone: "bg-sky",
    title: "Playlists e curtidas",
    text: "Fila, favoritos e histórico.",
  },
  {
    icon: <IconPalette className="h-5 w-5" />,
    tone: "bg-pink",
    title: "23 temas",
    text: "Claro, escuro e retrô.",
  },
  {
    icon: <IconYoutube className="h-5 w-5" />,
    tone: "bg-butter",
    title: "YouTube na web",
    text: "Player interno e MP3 via yt-dlp.",
  },
  {
    icon: <IconShield className="h-5 w-5" />,
    tone: "bg-lime",
    title: "Sem conta ou nuvem",
    text: "Nada sai do seu aparelho.",
  },
  {
    icon: <IconSparkles className="h-5 w-5" />,
    tone: "bg-sky",
    title: "Grátis e sem anúncios",
    text: "Sem interrupções, sem assinatura.",
  },
];

export default function Features() {
  return (
    <section
      id="recursos"
      className="scroll-mt-20 border-t-2 border-ink bg-paper py-16 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <p className="inline-flex w-fit items-center gap-2 rounded-md border-2 border-ink bg-lime px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-ink shadow-[2px_2px_0_0_var(--color-ink)]">
          <span aria-hidden className="inline-block h-1.5 w-1.5 bg-current" />
          Recursos
        </p>
        <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.05] tracking-[-0.02em] text-ink sm:text-5xl">
          O essencial.
        </h2>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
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
                <h3 className="font-display text-[15px] font-bold leading-snug tracking-tight text-ink">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm leading-6 text-ash">{item.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
