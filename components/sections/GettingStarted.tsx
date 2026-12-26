import type { ReactNode } from "react";
import SectionHeading from "../ui/SectionHeading";
import Tag from "../ui/Tag";
import { IconGlobe, IconSmartphone } from "../icons";

function InlineCode({ children }: { children: ReactNode }) {
  return (
    <code className="break-words rounded-md border-2 border-ink bg-butter px-1.5 py-0.5 font-mono text-[11px] font-semibold text-ink">
      {children}
    </code>
  );
}

function Command({ children }: { children: string }) {
  return (
    <pre className="mt-3 overflow-x-auto rounded-lg border-2 border-ink bg-ink p-4 text-xs leading-6 text-paper shadow-[4px_4px_0_0_var(--color-pink)]">
      <code>{children}</code>
    </pre>
  );
}

function StepLabel({ children }: { children: ReactNode }) {
  return (
    <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-ash">
      {children}
    </p>
  );
}

export default function GettingStarted() {
  return (
    <section
      id="como-rodar"
      className="scroll-mt-24 border-t-2 border-ink bg-paper py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Como rodar"
          tone="lime"
          title="Rode no navegador ou leve no bolso"
          description="Escolha sua versão: suba a web no seu servidor com PHP e SQLite ou instale o app como PWA e app Android. As duas são gratuitas, sem conta e sem anúncios."
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          <article
            id="web"
            className="flex min-w-0 scroll-mt-24 flex-col rounded-xl border-2 border-ink bg-white p-6 shadow-[6px_6px_0_0_var(--color-ink)] sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border-2 border-ink bg-sky text-ink shadow-[2px_2px_0_0_var(--color-ink)]">
                  <IconGlobe className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-ash">
                    Versão web
                  </p>
                  <h3 className="mt-1 font-display text-lg font-bold tracking-tight text-ink">
                    No navegador, no seu servidor
                  </h3>
                </div>
              </div>
              <Tag>Web</Tag>
            </div>

            <p className="mt-5 text-sm leading-6 text-ash">
              Requisitos: <InlineCode>PHP 8+</InlineCode> com SQLite. Para
              YouTube e YouTube Music, também <InlineCode>yt-dlp</InlineCode> e{" "}
              <InlineCode>ffmpeg</InlineCode> — a imagem Docker do projeto já
              traz tudo pronto.
            </p>

            <div className="mt-6 space-y-5">
              <div>
                <StepLabel>Com PHP</StepLabel>
                <Command>{`cd Vynl-web
php database/seed.php
php -S localhost:8000 -t public public/index.php`}</Command>
              </div>
              <div>
                <StepLabel>Com Docker</StepLabel>
                <Command>{`cd Vynl-web
docker compose up -d`}</Command>
              </div>
            </div>

            <p className="mt-auto pt-5 text-sm leading-6 text-ash">
              Acesse <InlineCode>http://localhost:8000</InlineCode>. O banco
              fica em <InlineCode>database/biblioteca.sqlite</InlineCode> e os
              arquivos em <InlineCode>public/musics</InlineCode>.
            </p>
          </article>

          <article
            id="app"
            className="flex min-w-0 scroll-mt-24 flex-col rounded-xl border-2 border-ink bg-white p-6 shadow-[6px_6px_0_0_var(--color-ink)] sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border-2 border-ink bg-lime text-ink shadow-[2px_2px_0_0_var(--color-ink)]">
                  <IconSmartphone className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-ash">
                    App
                  </p>
                  <h3 className="mt-1 font-display text-lg font-bold tracking-tight text-ink">
                    PWA instalável e Android
                  </h3>
                </div>
              </div>
              <Tag>App</Tag>
            </div>

            <p className="mt-5 text-sm leading-6 text-ash">
              Requisitos: <InlineCode>Node.js 22+</InlineCode>. Para gerar o
              APK, também JDK 21 e Android SDK com{" "}
              <InlineCode>platform-tools</InlineCode>,{" "}
              <InlineCode>platforms;android-36</InlineCode> e{" "}
              <InlineCode>build-tools;36.0.0</InlineCode>.
            </p>

            <div className="mt-6 space-y-5">
              <div>
                <StepLabel>PWA local</StepLabel>
                <Command>{`cd mobile
npm install
npm run serve`}</Command>
                <p className="mt-2 text-sm leading-6 text-ash">
                  Acesse <InlineCode>http://localhost:4173</InlineCode>. Para
                  instalar como PWA no celular, sirva por HTTPS ou localhost.
                </p>
              </div>
              <div>
                <StepLabel>APK Android (debug)</StepLabel>
                <Command>{`cd mobile
npm install
npm run build
npx cap sync android
npm run apk`}</Command>
              </div>
            </div>

            <p className="mt-auto pt-5 text-sm leading-6 text-ash">
              Prefere não compilar? Baixe o APK pronto em{" "}
              <a
                href="#download-app"
                className="font-semibold text-ink underline decoration-ink decoration-2 underline-offset-4 transition hover:text-ash"
              >
                Downloads
              </a>
              . O APK debug é gerado em{" "}
              <InlineCode>android/app/build/outputs/apk/debug/</InlineCode>{" "}
              como <InlineCode>app-debug.apk</InlineCode>. Instale com{" "}
              <InlineCode>adb install -r</InlineCode> ou abra o projeto com{" "}
              <InlineCode>npm run android</InlineCode>.
            </p>
          </article>
        </div>

        <p className="mt-8 rounded-xl border-2 border-dashed border-ink/70 bg-white/70 p-5 text-sm leading-6 text-ash">
          Na organização dos projetos, a versão web fica em{" "}
          <InlineCode>Vynl-web/</InlineCode> e o app em{" "}
          <InlineCode>Vynl-mobile/mobile/</InlineCode>. O app usa o appId{" "}
          <InlineCode>com.vynl.mobile</InlineCode>,{" "}
          <InlineCode>minSdkVersion 24</InlineCode> e{" "}
          <InlineCode>compileSdkVersion/targetSdkVersion 36</InlineCode>. Se
          alterar <InlineCode>src/vendor/</InlineCode> ou atualizar
          dependências do app, rode <InlineCode>npm run build</InlineCode> para
          regerar os bundles em <InlineCode>www/js/vendor/</InlineCode>.
        </p>
      </div>
    </section>
  );
}
