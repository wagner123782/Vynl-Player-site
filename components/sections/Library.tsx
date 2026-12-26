import SectionHeading from "../ui/SectionHeading";
import Tag from "../ui/Tag";
import { IconCheck, IconMusicNote, IconSort } from "../icons";

const webLibrary = [
  "Upload de arquivos ou sincronização da pasta public/musics",
  "Biblioteca em SQLite com busca, gêneros e favoritas",
  "Metadados e capas extraídos automaticamente com ffprobe e ffmpeg",
];

const categories = [
  "Todas as músicas",
  "Artistas",
  "Álbuns",
  "Gêneros",
  "Pastas",
  "Favoritas",
  "Adicionadas recentemente",
  "Mais reproduzidas",
];

const chipTones = [
  "bg-white text-ink",
  "bg-butter text-ink",
  "bg-ink text-paper",
  "bg-sky text-ink",
  "bg-pink text-ink",
  "bg-lime text-ink",
];

function CheckBullet({ tone = "bg-lime" }: { tone?: string }) {
  return (
    <span
      className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 border-ink text-ink shadow-[2px_2px_0_0_var(--color-ink)] ${tone}`}
    >
      <IconCheck className="h-3.5 w-3.5" />
    </span>
  );
}

export default function Library() {
  return (
    <section
      id="biblioteca"
      className="scroll-mt-24 border-t-2 border-ink bg-sky-soft py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Biblioteca"
              tone="violet"
              title="Sua biblioteca, na web e no app"
              description="As duas versões organizam suas músicas por metadados e deixam tudo à mão. A diferença é onde os arquivos vivem: no seu servidor, na web, ou no aparelho, no app."
            />
            <ul className="mt-8 space-y-4">
              <li className="flex gap-3">
                <CheckBullet />
                <span className="text-sm leading-6 text-ink/80">
                  <strong className="font-semibold text-ink">Web:</strong> envie
                  músicas ou sincronize a pasta{" "}
                  <code className="rounded-md border-2 border-ink bg-white px-1.5 py-0.5 font-mono text-[11px] font-semibold">
                    public/musics
                  </code>
                  ; a biblioteca fica em SQLite no seu servidor.
                </span>
              </li>
              <li className="flex gap-3">
                <CheckBullet tone="bg-sky" />
                <span className="text-sm leading-6 text-ink/80">
                  <strong className="font-semibold text-ink">App:</strong>{" "}
                  conecte pastas do aparelho — no Android via SAF e na PWA
                  desktop via File System Access API — com varredura automática
                  de subpastas.
                </span>
              </li>
              <li className="flex gap-3">
                <CheckBullet tone="bg-butter" />
                <span className="text-sm leading-6 text-ink/80">
                  Busque por músicas, artistas e álbuns; ordene por nome,
                  artista, álbum, duração e data de adição.
                </span>
              </li>
              <li className="flex gap-3">
                <CheckBullet tone="bg-pink" />
                <span className="text-sm leading-6 text-ink/80">
                  Arquivos novos entram sozinhos e duplicados são pulados nas
                  duas versões.
                </span>
              </li>
            </ul>
          </div>
          <div className="space-y-5">
            <div className="rounded-xl border-2 border-ink bg-white p-6 shadow-[4px_4px_0_0_var(--color-ink)]">
              <div className="flex items-center justify-between gap-4">
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-ash">
                  Na versão web
                </p>
                <Tag>Web</Tag>
              </div>
              <ul className="mt-4 space-y-3">
                {webLibrary.map((item) => (
                  <li key={item} className="flex gap-3">
                    <IconCheck className="mt-0.5 h-4 w-4 shrink-0 text-ink" />
                    <span className="text-sm leading-6 text-ash">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border-2 border-ink bg-white p-6 shadow-[4px_4px_0_0_var(--color-ink)] sm:p-8">
              <div className="flex items-center justify-between gap-4">
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-ash">
                  Categorias automáticas
                </p>
                <Tag>App</Tag>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {categories.map((c, i) => (
                  <span
                    key={c}
                    className={`rounded-md border-2 border-ink px-3 py-1.5 text-xs font-semibold shadow-[2px_2px_0_0_var(--color-ink)] transition duration-200 hover:-translate-y-0.5 ${
                      chipTones[i % chipTones.length]
                    }`}
                  >
                    {c}
                  </span>
                ))}
              </div>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-lg border-2 border-ink bg-butter-soft p-4 shadow-[3px_3px_0_0_var(--color-ink)]">
                  <span className="flex h-9 w-9 items-center justify-center rounded-md border-2 border-ink bg-white text-ink shadow-[2px_2px_0_0_var(--color-ink)]">
                    <IconMusicNote className="h-4 w-4" />
                  </span>
                  <p className="mt-3 font-display text-[15px] font-bold leading-snug text-ink">
                    Página de artista
                  </p>
                  <p className="mt-1 text-xs leading-5 text-ash">
                    Nome, capa, lista de álbuns e todas as músicas.
                  </p>
                </div>
                <div className="rounded-lg border-2 border-ink bg-pink-soft p-4 shadow-[3px_3px_0_0_var(--color-ink)]">
                  <span className="flex h-9 w-9 items-center justify-center rounded-md border-2 border-ink bg-white text-ink shadow-[2px_2px_0_0_var(--color-ink)]">
                    <IconSort className="h-4 w-4" />
                  </span>
                  <p className="mt-3 font-display text-[15px] font-bold leading-snug text-ink">
                    Página de álbum
                  </p>
                  <p className="mt-1 text-xs leading-5 text-ash">
                    Nome, capa, artista, ano e faixas ordenadas por número.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
