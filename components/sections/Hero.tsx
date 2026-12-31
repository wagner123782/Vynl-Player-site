import Image from "next/image";
import { appRelease, nativeRelease, webRelease } from "../../lib/releases";
import { IconArrowRight, IconDownload, IconStar } from "../icons";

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
            Player de música · Web · Android · Nativo
          </span>
          <h1 className="mt-7 font-display text-[3.6rem] font-extrabold leading-[0.9] tracking-[-0.045em] text-ink sm:text-7xl lg:text-[5.2rem]">
            <span className="block">Vynl</span>
            <span className="mt-3 block w-fit bg-ink px-3 pb-1.5 pt-0.5 text-paper shadow-[5px_5px_0_0_var(--color-pink)]">
              Player
            </span>
          </h1>
          <p className="mt-6 max-w-md font-display text-lg leading-7 text-ash sm:text-xl sm:leading-8">
            Sua música, sem nuvem. Grátis, sem anúncios e sem conta — no
            navegador, no Android e no app nativo em Flutter.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#download"
              className="inline-flex items-center gap-2 rounded-md border-2 border-ink bg-ink px-6 py-3.5 text-sm font-semibold text-paper shadow-[4px_4px_0_0_var(--color-pink)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_0_var(--color-pink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink active:translate-y-0 active:shadow-none"
            >
              <IconDownload className="h-4 w-4" />
              Baixar agora
            </a>
            <a
              href={nativeRelease.repository}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-md border-2 border-ink bg-white px-6 py-3.5 text-sm font-semibold text-ink shadow-[4px_4px_0_0_var(--color-ink)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-butter hover:shadow-[6px_6px_0_0_var(--color-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink active:translate-y-0 active:shadow-none"
            >
              Ver no GitHub
              <IconArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </a>
          </div>
          <p className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-[11px] font-medium text-ash">
            <span>
              <strong className="font-bold text-ink">Flutter</strong> v
              {nativeRelease.version}
            </span>
            <span aria-hidden>·</span>
            <span>
              <strong className="font-bold text-ink">PWA</strong> v
              {appRelease.version}
            </span>
            <span aria-hidden>·</span>
            <span>
              <strong className="font-bold text-ink">Web</strong>{" "}
              {webRelease.branch}
            </span>
          </p>
        </div>

        <div className="relative mx-auto w-[255px] sm:w-[285px]">
          <div
            aria-hidden
            className="absolute -inset-4 -z-10 hidden rotate-[-3deg] rounded-xl border-2 border-ink bg-violet-soft sm:block"
          />
          <div className="relative rotate-[1.5deg] rounded-[2rem] border-2 border-ink bg-white p-2.5 shadow-[8px_8px_0_0_var(--color-ink)] transition-transform duration-500 hover:rotate-0">
            <div className="overflow-hidden rounded-[1.5rem] border-2 border-ink bg-paper">
              <Image
                src="/downloads/app.jpg"
                alt="Tela do app Vynl Player no celular: biblioteca offline com capas e player"
                width={780}
                height={1688}
                sizes="(min-width: 1024px) 285px, 70vw"
                preload
                className="h-auto w-full"
              />
            </div>
          </div>
          <p className="absolute -top-4 left-0 -rotate-3 rounded-md border-2 border-ink bg-ink px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-paper shadow-[2px_2px_0_0_var(--color-pink)] sm:left-1">
            Offline no bolso
          </p>
          <p className="absolute -bottom-4 right-0 rotate-2 rounded-md border-2 border-ink bg-butter px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-ink shadow-[2px_2px_0_0_var(--color-ink)] sm:right-1">
            23 temas
          </p>
        </div>
      </div>
    </section>
  );
}
