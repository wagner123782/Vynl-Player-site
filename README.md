# Vynl Player — site

Página web (landing page) do **Vynl Player**, o player de música para
navegador e celular. O site apresenta as duas versões do produto:

- **Versão web** (`Vynl-web/`): aplicação PHP + SQLite que roda no seu
  servidor, com upload de músicas, sincronização de pasta, YouTube e
  YouTube Music internos e download em MP3 via `yt-dlp`/`ffmpeg`.
- **App** (`Vynl-mobile/mobile/`): PWA instalável e app Android via
  Capacitor, 100% offline, com biblioteca no aparelho (IndexedDB +
  localStorage), 23 temas e reprodução em segundo plano.

Construída com Next.js (App Router), TypeScript e Tailwind CSS v4.

Design baseado na **interface do Kindle**, com energia de zine adolescente:
tela de e-ink em tons de papel (`#f2ede1`), tinta (`#191919`) e cinzas
quentes, contornos grossos (`border-2 border-ink`), sombras duras sem blur
(`shadow-[...]`), cartões retangulares, adesivos recortados e uma barra de
status no topo. Tudo monocromático — os tokens antigos de cor (`lime`, `violet`,
`pink`, `sky`, `butter`) agora são superfícies de e-ink (claros/escuros) para
manter contraste. Tipografia: **Literata** nos títulos e descrições
(`font-display`, serifada de leitura), **Inter** na interface (`font-sans`) e
**Geist Mono** nos rótulos (`font-mono`). O sistema visual (tokens, `bg-grid`,
`bg-dots`, keyframes e `prefers-reduced-motion`) fica em `app/globals.css`; a
faixa animada fica em `components/Marquee.tsx`.

## Rodar

Requisito: Node.js 22+.

```bash
npm install
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000).

## Scripts

| Comando | Descrição |
| --- | --- |
| `npm run dev` | servidor de desenvolvimento |
| `npm run build` | build de produção |
| `npm start` | serve o build de produção |
| `npm run lint` | ESLint |

## Estrutura

```
app/
├── layout.tsx        # metadata, fontes (Literata/Inter/Geist Mono) e lang pt-BR
├── page.tsx          # composição da página
└── globals.css       # Tailwind, tokens de cor/fonte, utilitários e keyframes
components/
├── Header.tsx        # navegação fixa
├── Footer.tsx
├── Marquee.tsx       # faixa animada de destaques
├── icons.tsx         # ícones SVG inline
├── ui/
│   ├── Card.tsx      # cartão de recurso com etiqueta de versão
│   ├── SectionHeading.tsx
│   └── Tag.tsx       # etiqueta Web / App / Web e app
└── sections/
    ├── Hero.tsx
    ├── Versions.tsx      # comparação entre a versão web e o app
    ├── Downloads.tsx     # download do APK do app e da versão web (GitHub)
    ├── Features.tsx
    ├── Library.tsx
    ├── ImportMusic.tsx
    ├── Playback.tsx
    ├── Themes.tsx
    ├── Privacy.tsx
    ├── Limitations.tsx
    ├── GettingStarted.tsx # como rodar a web (PHP/Docker) e o app (PWA/APK)
    └── CallToAction.tsx
lib/
└── releases.ts       # versão atual do app (APK) e links da web no GitHub
public/
├── logo/             # marca do Vynl
├── downloads/        # capturas reais do app (app.jpg) e da versão web (web.jpg)
└── versions/         # APKs pré-compilados servidos pelo site
```

## Downloads

- **App:** os APKs pré-compilados ficam em `public/versions/`. A versão atual
  (`vynl-app-1.0.0.apk`) e as anteriores são cadastradas em `lib/releases.ts`
  (`appReleases`). Para lançar uma nova versão, copie o APK para
  `public/versions/` e adicione a entrada no topo da lista.
- **Versão web:** não é hospedada no site; o botão aponta para o GitHub
  (`https://github.com/wagner123782/Vynl-Player-web`), com ZIP da branch
  `main` e link do repositório.

Cada download é uma seção própria: `#download-app` (celular, com captura real
do app) e `#download-web` (PC, com captura real da versão web). O contêiner
`#download` reúne as duas para o link da navegação. As capturas ficam em
`public/downloads/` (`app.jpg` e `web.jpg`).

As seções usam etiquetas (`Web`, `App`, `Web e app`) para deixar claro o que
vale para cada versão. O conteúdo reflete a documentação dos dois projetos:
`ARQUITETURA.md` da versão web e o `README.md` do app.
