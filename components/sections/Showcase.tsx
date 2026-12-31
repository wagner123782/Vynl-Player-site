import Image from "next/image";

export default function Showcase() {
  return (
    <section
      id="galeria"
      className="scroll-mt-20 border-t-2 border-ink bg-paper py-16 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-[1.35fr_0.65fr]">
          <figure className="relative rounded-xl border-2 border-ink bg-white p-2.5 shadow-[8px_8px_0_0_var(--color-ink)] sm:p-3">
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
              alt="Biblioteca da versão web do Vynl no PC: lista de músicas com capas, filtros e player"
              width={1440}
              height={900}
              sizes="(min-width: 1024px) 600px, 100vw"
              className="mt-2.5 h-auto w-full rounded-lg border-2 border-ink"
            />
            <figcaption className="absolute -top-4 right-4 rotate-2 rounded-md border-2 border-ink bg-butter px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-ink shadow-[2px_2px_0_0_var(--color-ink)]">
              Web · PC
            </figcaption>
          </figure>

          <figure className="relative mx-auto w-full max-w-[245px] lg:max-w-[265px]">
            <div
              aria-hidden
              className="absolute -inset-4 -z-10 hidden rotate-2 rounded-xl border-2 border-ink bg-lime-soft sm:block"
            />
            <div className="relative rotate-[1.2deg] rounded-[2rem] border-2 border-ink bg-white p-2.5 shadow-[8px_8px_0_0_var(--color-ink)] transition-transform duration-500 hover:rotate-0">
              <div className="overflow-hidden rounded-[1.5rem] border-2 border-ink bg-paper">
                <Image
                  src="/downloads/app.jpg"
                  alt="Tela do app Vynl no celular com a biblioteca offline"
                  width={780}
                  height={1688}
                  sizes="(min-width: 1024px) 265px, 60vw"
                  className="h-auto w-full"
                />
              </div>
            </div>
            <figcaption className="absolute -bottom-4 left-2 rotate-[-2deg] rounded-md border-2 border-ink bg-ink px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-paper shadow-[2px_2px_0_0_var(--color-pink)]">
              Android
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
