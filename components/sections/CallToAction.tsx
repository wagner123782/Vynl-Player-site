import { IconArrowRight, IconStar } from "../icons";

export default function CallToAction() {
  return (
    <section className="border-t-2 border-ink bg-paper py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-xl border-2 border-ink bg-violet p-8 text-paper shadow-[8px_8px_0_0_var(--color-ink)] sm:p-14">
          <IconStar className="pointer-events-none absolute -right-8 -top-8 h-44 w-44 rotate-12 text-paper/10" />
          <IconStar className="pointer-events-none absolute -bottom-10 right-24 h-28 w-28 -rotate-12 text-paper/10" />
          <IconStar className="pointer-events-none absolute right-10 top-12 hidden h-8 w-8 rotate-6 text-paper/30 sm:block" />
          <div className="relative max-w-xl">
            <p className="w-fit -rotate-1 rounded-md border-2 border-ink bg-lime px-3.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-ink shadow-[2px_2px_0_0_var(--color-pink)]">
              Grátis · sem conta · sem anúncios
            </p>
            <h2 className="mt-6 font-display text-3xl font-extrabold leading-[1.02] tracking-[-0.02em] sm:text-5xl">
              Sua música, <span className="text-lime">onde você quiser.</span>
            </h2>
            <p className="mt-5 font-display text-base leading-7 text-paper/80 sm:text-[17px]">
              O Vynl existe em duas versões que falam a mesma língua: a web,
              para rodar no seu servidor e no navegador, e o app, para levar a
              biblioteca offline no celular. Escolha a sua — ou use as duas.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#download-app"
                className="inline-flex items-center gap-2 rounded-md border-2 border-ink bg-lime px-6 py-3 text-sm font-semibold text-ink shadow-[4px_4px_0_0_var(--color-pink)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:shadow-[6px_6px_0_0_var(--color-pink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper active:translate-y-0 active:shadow-none"
              >
                Baixar o app
                <IconArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#download-web"
                className="inline-flex items-center gap-2 rounded-md border-2 border-ink bg-paper px-6 py-3 text-sm font-semibold text-ink shadow-[4px_4px_0_0_var(--color-pink)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-butter hover:shadow-[6px_6px_0_0_var(--color-pink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper active:translate-y-0 active:shadow-none"
              >
                Baixar versão web
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
