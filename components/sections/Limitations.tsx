import SectionHeading from "../ui/SectionHeading";
import Tag from "../ui/Tag";

const limitations = [
  {
    scope: "App",
    text: "O Vynl não baixa áudio do YouTube: a integração oficial só busca, mostra informações e abre links. No app, os downloads ficam restritos a fontes que autorizam, como o Internet Archive.",
  },
  {
    scope: "Web",
    text: "O download em MP3 e os recursos de YouTube Music dependem de PHP, yt-dlp e ffmpeg no seu servidor, além de acesso à internet.",
  },
  {
    scope: "App",
    text: "A varredura de pastas depende da plataforma: no Android usa o plugin nativo (SAF); na PWA, só funciona em navegadores desktop Chromium — em celular com PWA instalada, use “Escolher arquivos”. Handles de pastas podem exigir reautorização após algum tempo.",
  },
  {
    scope: "App",
    text: "O APK gerado por npm run apk é debug. Para distribuir, gere um release assinado no Android Studio.",
  },
  {
    scope: "Web",
    text: "A versão web é uma aplicação PHP com SQLite e precisa de um servidor para rodar; o Docker incluído no projeto é o jeito mais simples de subir tudo.",
  },
  {
    scope: "Web e app",
    text: "As bibliotecas não se sincronizam sozinhas: a web fica no seu servidor e o app no aparelho, cada um com suas próprias músicas, playlists e histórico.",
  },
];

export default function Limitations() {
  return (
    <section
      id="limitacoes"
      className="scroll-mt-24 border-t-2 border-ink bg-butter-soft py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Limitações"
          tone="pink"
          title="O que o Vynl não faz"
          description="Transparência importa: estes são os limites de cada versão, por respeito aos termos de uso das plataformas, aos direitos autorais e ao que cada formato se propõe a fazer."
        />
        <ul className="mt-12 grid gap-5 md:grid-cols-2">
          {limitations.map((l) => (
            <li
              key={l.text}
              className="flex flex-col items-start gap-3 rounded-xl border-2 border-ink bg-white p-5 shadow-[3px_3px_0_0_var(--color-ink)]"
            >
              <Tag>{l.scope}</Tag>
              <span className="text-sm leading-6 text-ash">{l.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
