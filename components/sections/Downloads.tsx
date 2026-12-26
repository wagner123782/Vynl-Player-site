import Image from "next/image";
import { appReleases, webRelease } from "../../lib/releases";
import {
  IconArrowRight,
  IconDownload,
  IconGlobe,
  IconSmartphone,
} from "../icons";
import SectionHeading from "../ui/SectionHeading";
import Tag from "../ui/Tag";

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-ash">
        {label}
      </dt>
      <dd className="mt-1 break-words text-[13px] font-semibold leading-5 text-ink">
        {value}
      </dd>
    </div>
  );
}

const primaryButton =
  "inline-flex items-center gap-2 rounded-md border-2 border-ink bg-ink px-5 py-3 text-sm font-semibold text-paper shadow-[4px_4px_0_0_var(--color-pink)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_0_var(--color-pink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink active:translate-y-0 active:shadow-none sm:px-6";

const secondaryButton =
  "group inline-flex items-center gap-2 rounded-md border-2 border-ink bg-white px-5 py-3 text-sm font-semibold text-ink shadow-[4px_4px_0_0_var(--color-ink)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-butter hover:shadow-[6px_6px_0_0_var(--color-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink active:translate-y-0 active:shadow-none sm:px-6";

export default function Downloads() {
  const [currentRelease, ...previousReleases] = appReleases;

  return (
    <div id="download" className="scroll-mt-24">
      <section
        id="download-app"
        className="scroll-mt-24 border-t-2 border-ink bg-violet-soft bg-dots py-20 sm:py-24"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div className="min-w-0">
              <SectionHeading
                eyebrow="Downloads · Celular"
                tone="pink"
                title="O app para o seu celular"
                description="O app Android fica aqui, em versões pré-compiladas prontas para instalar. Também é uma PWA instalável pelo navegador, com a biblioteca 100% offline no aparelho."
              />

              <div className="mt-8 rounded-xl border-2 border-ink bg-white p-5 shadow-[6px_6px_0_0_var(--color-ink)] sm:p-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border-2 border-ink bg-lime text-ink shadow-[2px_2px_0_0_var(--color-ink)]">
                      <IconSmartphone className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-ash">
                        Android 7.0+ · PWA e APK
                      </p>
                      <p className="mt-1 break-words font-mono text-sm font-bold text-ink">
                        {currentRelease.fileName}
                      </p>
                    </div>
                  </div>
                  <Tag>App</Tag>
                </div>

                <dl className="mt-5 grid grid-cols-3 gap-3 rounded-lg border-2 border-dashed border-ink/50 bg-lime-soft p-4">
                  <Meta label="Versão" value={`v${currentRelease.version}`} />
                  <Meta label="Tamanho" value={currentRelease.size} />
                  <Meta label="Android" value={currentRelease.minAndroid} />
                </dl>

                <p className="mt-4 text-sm leading-6 text-ash">
                  Leve sua biblioteca offline no bolso: pastas do aparelho,
                  playlists, curtidas, histórico, reprodução em segundo plano,
                  23 temas, personagens e GIFs. Sem conta e sem nuvem.
                </p>
                <p className="mt-3 text-xs leading-5 text-ash">
                  {currentRelease.notes}
                </p>

                {previousReleases.length > 0 && (
                  <div className="mt-5 rounded-lg border-2 border-dashed border-ink/50 bg-paper p-4">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-ash">
                      Versões anteriores
                    </p>
                    <ul className="mt-2 space-y-1">
                      {previousReleases.map((release) => (
                        <li key={release.version}>
                          <a
                            href={release.file}
                            download={release.fileName}
                            className="flex items-center justify-between gap-3 rounded-md px-1.5 py-1.5 text-sm font-semibold text-ink transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                          >
                            <span className="font-mono">
                              v{release.version}
                            </span>
                            <span className="font-mono text-xs font-medium text-ash">
                              {release.size} · {release.releasedAt}
                            </span>
                            <IconDownload className="h-4 w-4 shrink-0" />
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={currentRelease.file}
                  download={currentRelease.fileName}
                  className={primaryButton}
                >
                  <IconDownload className="h-4 w-4" />
                  Baixar APK
                </a>
                <a href="#app" className={secondaryButton}>
                  Como instalar
                  <IconArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </a>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[255px] sm:max-w-[275px]">
              <div
                aria-hidden
                className="absolute -inset-4 -z-10 hidden rotate-2 rounded-xl border-2 border-ink bg-lime-soft sm:block"
              />
              <div className="relative rotate-[1.2deg] rounded-[2rem] border-2 border-ink bg-white p-2.5 shadow-[8px_8px_0_0_var(--color-ink)] transition-transform duration-500 hover:rotate-0">
                <div className="overflow-hidden rounded-[1.5rem] border-2 border-ink bg-paper">
                  <Image
                    src="/downloads/app.jpg"
                    alt="Tela inicial do app Vynl no celular: biblioteca offline com capas, playlists, curtidas e navegação inferior"
                    width={780}
                    height={1688}
                    sizes="(min-width: 1024px) 280px, 70vw"
                    className="h-auto w-full"
                  />
                </div>
              </div>
              <p className="absolute -top-5 left-0 hidden -rotate-3 rounded-md border-2 border-ink bg-ink px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-paper shadow-[2px_2px_0_0_var(--color-pink)] sm:block lg:left-2">
                Offline no bolso
              </p>
              <p className="absolute -bottom-5 right-0 hidden rotate-2 rounded-md border-2 border-ink bg-butter px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-ink shadow-[2px_2px_0_0_var(--color-ink)] sm:block lg:right-2">
                PWA + Android
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="download-web"
        className="scroll-mt-24 border-t-2 border-ink bg-paper py-20 sm:py-24"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <div className="relative order-2 min-w-0 lg:order-1">
              <div className="relative rounded-xl border-2 border-ink bg-white p-2.5 shadow-[8px_8px_0_0_var(--color-ink)] sm:p-3">
                <div className="flex items-center gap-2 border-b-2 border-ink px-1 pb-2.5 pt-1">
                  <span className="h-2.5 w-2.5 rounded-full border border-ink bg-pink" />
                  <span className="h-2.5 w-2.5 rounded-full border border-ink bg-butter" />
                  <span className="h-2.5 w-2.5 rounded-full border border-ink bg-lime" />
                  <span className="ml-2 min-w-0 flex-1 truncate rounded-md border border-ink/40 bg-paper px-2.5 py-1 font-mono text-[9px] font-medium text-ash">
                    localhost:8000 · Biblioteca
                  </span>
                </div>
                <Image
                  src="/downloads/web.jpg"
                  alt="Biblioteca da versão web do Vynl no PC: lista de músicas com capas, gêneros, filtros e player fixo"
                  width={1440}
                  height={900}
                  sizes="(min-width: 1024px) 520px, 100vw"
                  className="mt-2.5 h-auto w-full rounded-lg border-2 border-ink"
                />
              </div>
              <p className="absolute -top-4 right-4 rotate-2 rounded-md border-2 border-ink bg-butter px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-ink shadow-[2px_2px_0_0_var(--color-ink)]">
                PC · PHP + SQLite
              </p>
            </div>

            <div className="order-1 min-w-0 lg:order-2">
              <SectionHeading
                eyebrow="Downloads · PC"
                tone="sky"
                title="A versão web para o seu PC"
                description="A versão web para PC é distribuída pelo GitHub: baixe o código, rode com PHP e SQLite e use no navegador. O ZIP da branch main traz o projeto completo."
              />

              <div className="mt-8 rounded-xl border-2 border-ink bg-white p-5 shadow-[6px_6px_0_0_var(--color-ink)] sm:p-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border-2 border-ink bg-sky text-ink shadow-[2px_2px_0_0_var(--color-ink)]">
                      <IconGlobe className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-ash">
                        PHP 8+ · SQLite · GitHub
                      </p>
                      <p className="mt-1 break-words font-mono text-sm font-bold text-ink">
                        {webRelease.repositoryLabel}
                      </p>
                    </div>
                  </div>
                  <Tag>Web · PC</Tag>
                </div>

                <dl className="mt-5 grid grid-cols-3 gap-3 rounded-lg border-2 border-dashed border-ink/50 bg-sky-soft p-4">
                  <Meta label="Branch" value={webRelease.branch} />
                  <Meta label="Stack" value="PHP + SQLite" />
                  <Meta label="Formato" value="ZIP / Git" />
                </dl>

                <p className="mt-4 text-sm leading-6 text-ash">
                  Rode no navegador do seu computador ou servidor: upload e
                  pasta public/musics, YouTube interno com MP3 via yt-dlp,
                  YouTube Music com playlists, curtidas e rádios, e 23 temas.
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={webRelease.download}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={primaryButton}
                >
                  <IconDownload className="h-4 w-4" />
                  Baixar ZIP
                </a>
                <a
                  href={webRelease.repository}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={secondaryButton}
                >
                  Ver no GitHub
                  <IconArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </a>
              </div>

              <p className="mt-4 text-xs leading-5 text-ash">
                {webRelease.notes}{" "}
                <a
                  href="#como-rodar"
                  className="font-semibold text-ink underline decoration-ink decoration-2 underline-offset-4 transition hover:text-ash"
                >
                  Como rodar
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
