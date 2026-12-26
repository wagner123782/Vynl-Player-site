import Card from "../ui/Card";
import SectionHeading from "../ui/SectionHeading";
import {
  IconAndroid,
  IconCheck,
  IconPalette,
  IconSmartphone,
  IconSparkles,
} from "../icons";

const themes = [
  { label: "Padrão", surface: "bg-white text-ink", active: true },
  { label: "Anos 2000", surface: "bg-butter text-ink" },
  { label: "Cyberpunk", surface: "bg-lime text-ink" },
  { label: "Matrix", surface: "bg-ink text-paper" },
  { label: "Neon Noir", surface: "bg-violet text-paper" },
  { label: "Vaporwave", surface: "bg-pink text-ink" },
];

export default function Themes() {
  return (
    <section
      id="temas"
      className="scroll-mt-24 border-t-2 border-ink bg-pink-soft py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Visual"
              tone="violet"
              title="23 temas nas duas versões"
              description="Do Padrão ao Cyberpunk, Matrix, Neon Noir e Vaporwave: os mesmos 23 temas na web e no app, com imagem de fundo personalizada em Ajustes → Aparência."
            />
            <div className="mt-8">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-ash">
                Ajustes → Aparência · 1 de 23
              </p>
              <div className="mt-3 grid max-w-lg grid-cols-2 gap-2.5 sm:grid-cols-3">
                {themes.map((t) => (
                  <div
                    key={t.label}
                    className={`flex h-20 flex-col justify-between rounded-lg border-2 border-ink p-2.5 shadow-[3px_3px_0_0_var(--color-ink)] transition duration-200 hover:-translate-y-0.5 ${t.surface}`}
                  >
                    <div className="flex items-start justify-between">
                      <span className="font-display text-lg font-bold leading-none">
                        Aa
                      </span>
                      {t.active ? (
                        <span className="flex h-4 w-4 items-center justify-center rounded-sm border border-current">
                          <IconCheck className="h-2.5 w-2.5" />
                        </span>
                      ) : null}
                    </div>
                    <span className="font-mono text-[9px] font-bold uppercase tracking-[0.12em]">
                      {t.label}
                    </span>
                  </div>
                ))}
                <div className="flex h-12 items-center justify-center rounded-lg border-2 border-dashed border-ink/50 bg-white/50 px-3 sm:col-span-3">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-ash">
                    +17 temas disponíveis
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Card
              icon={<IconPalette className="h-5 w-5" />}
              title="Temas e fundo personalizado"
              tag="Web e app"
            >
              Escolha entre 23 temas prontos e aplique uma imagem de fundo com
              véu ajustável em Ajustes → Aparência.
            </Card>
            <Card
              icon={<IconSparkles className="h-5 w-5" />}
              title="Personagens e GIFs flutuando"
              tag="Web"
            >
              Na versão web, escolha personagens e envie GIFs para flutuar
              pela tela sem bloquear os cliques.
            </Card>
            <Card
              icon={<IconSmartphone className="h-5 w-5" />}
              title="PWA instalável"
              tag="App"
            >
              Instalável pelo navegador, com funcionamento offline por service
              worker. Em celular, use HTTPS ou localhost para instalar.
            </Card>
            <Card
              icon={<IconAndroid className="h-5 w-5" />}
              title="Integração Android"
              tag="App"
            >
              Botão físico de voltar, barras do sistema seguindo o tema,
              splash/ícone próprios e plugin LocalMusic via Capacitor para as
              pastas (SAF).
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
