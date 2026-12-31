# Vynl Player — site

Landing page do **Vynl Player**, player de música grátis, sem conta e sem
anúncios. Página curta e direta ao download, com três versões:

- **App nativo** (`Vynl-Player-mobile-native`, Flutter): app Android offline
  em Flutter.
- **App PWA** (`Vynl-Player-mobile`, PWA + Capacitor): instalável pelo
  navegador e APK Android.
- **Versão web** (`Vynl-Player-web`, PHP + SQLite): roda no seu computador ou
  servidor, com YouTube/YouTube Music e download via `yt-dlp`.

Construída com Next.js (App Router), TypeScript e Tailwind CSS v4.

Visual baseado na interface do Kindle: fundo de papel (`#f2ede1`), tinta
(`#191919`), contornos grossos, sombras duras e tipografia **Literata**
(títulos), **Inter** (interface) e **Geist Mono** (rótulos). Tokens e
utilitários ficam em `app/globals.css`.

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
├── layout.tsx        # metadata, fontes e lang pt-BR
├── page.tsx          # composição da página
└── globals.css       # Tailwind, tokens e utilitários
components/
├── Header.tsx        # logo, âncoras e botão Baixar
├── Footer.tsx        # links dos repositórios
├── icons.tsx         # ícones SVG inline
└── sections/
    ├── Hero.tsx      # chamada + captura do app
    ├── Downloads.tsx # nativo, PWA e web
    ├── Features.tsx  # recursos em uma linha cada
    └── Showcase.tsx  # capturas do app e da web
lib/
└── releases.ts       # versões, links e disponibilidade dos APKs
public/
├── logo/             # marca do Vynl
├── downloads/        # capturas (app.jpg e web.jpg)
└── versions/         # APKs servidos pelo site
```

## Downloads

- **App PWA:** APK atual em `public/versions/vynl-app-1.0.1.apk`, cadastrado
  em `lib/releases.ts` (`appRelease`).
- **App nativo:** o site detecta automaticamente o arquivo
  `public/versions/Vynl-AppNative.apk` e mostra o tamanho real no cartão em
  destaque, com download direto e link para o GitHub. Se o arquivo não existir,
  o cartão aponta apenas para o repositório.
- **Versão web:** botão aponta para o ZIP da branch `main` no GitHub.
