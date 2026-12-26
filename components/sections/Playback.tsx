import Card from "../ui/Card";
import SectionHeading from "../ui/SectionHeading";
import {
  IconClock,
  IconGlobe,
  IconHeart,
  IconList,
  IconPlay,
  IconVolume,
} from "../icons";

const playerFeatures = [
  {
    icon: <IconPlay className="h-5 w-5" />,
    title: "Controles completos",
    tag: "Web e app",
    text: "Play/pause, anterior/próxima, fila, modo aleatório e repetição por fila ou por faixa.",
  },
  {
    icon: <IconVolume className="h-5 w-5" />,
    title: "Volume e seek",
    tag: "Web e app",
    text: "Controle de volume e barra de progresso com duração, tempo atual e seek interativo.",
  },
  {
    icon: <IconClock className="h-5 w-5" />,
    title: "Rádio, timer e segundo plano",
    tag: "App",
    text: "Rádio automática, timer de sono e reprodução em segundo plano no Android via Media Session e foreground service de mídia.",
  },
  {
    icon: <IconGlobe className="h-5 w-5" />,
    title: "Player fixo na web",
    tag: "Web",
    text: "O player permanece fixo enquanto você navega pela biblioteca e pelo YouTube Music, com Media Session no navegador.",
  },
];

export default function Playback() {
  return (
    <section
      id="reproducao"
      className="scroll-mt-24 border-t-2 border-ink bg-paper py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Reprodução"
          tone="sky"
          title="Um player feito para ouvir sem pensar"
          description="Fila, aleatório, repetição, volume e seek nas duas versões. No app, a música continua em segundo plano no Android; na web, o player fixo acompanha a navegação."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {playerFeatures.map((f) => (
            <Card key={f.title} icon={f.icon} title={f.title} tag={f.tag}>
              {f.text}
            </Card>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-4 rounded-xl border-2 border-ink bg-white p-5 shadow-[4px_4px_0_0_var(--color-ink)]">
          <span className="flex h-11 w-11 items-center justify-center rounded-lg border-2 border-ink bg-ink text-paper shadow-[2px_2px_0_0_var(--color-ink)]">
            <IconPlay className="h-5 w-5" />
          </span>
          <div className="min-w-[180px] flex-1">
            <div className="flex items-center justify-between gap-3">
              <span className="font-display text-[13px] font-bold text-ink">
                Horizonte Sonoro
              </span>
              <span className="font-mono text-[10px] font-bold tabular-nums text-ash">
                2:24 / 3:36
              </span>
            </div>
            <div className="mt-2 h-2.5 overflow-hidden rounded-full border-2 border-ink bg-paper">
              <div className="h-full w-2/3 rounded-full bg-ink" />
            </div>
          </div>
          <div className="flex items-center gap-2 text-ink">
            <span className="flex h-9 w-9 items-center justify-center rounded-md border-2 border-ink bg-pink shadow-[2px_2px_0_0_var(--color-ink)]">
              <IconHeart className="h-4 w-4" />
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-md border-2 border-ink bg-sky shadow-[2px_2px_0_0_var(--color-ink)]">
              <IconList className="h-4 w-4" />
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-md border-2 border-ink bg-butter shadow-[2px_2px_0_0_var(--color-ink)]">
              <IconVolume className="h-4 w-4" />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
