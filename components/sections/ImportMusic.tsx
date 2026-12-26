import Card from "../ui/Card";
import SectionHeading from "../ui/SectionHeading";
import {
  IconArchive,
  IconFolder,
  IconSearch,
  IconSmartphone,
  IconYoutube,
} from "../icons";

const sources = [
  {
    icon: <IconFolder className="h-5 w-5" />,
    title: "Upload e pasta",
    tag: "Web",
    text: "Envie arquivos pela tela ou copie músicas para public/musics e clique em sincronizar. Metadados e capas são extraídos no seu servidor.",
  },
  {
    icon: <IconSmartphone className="h-5 w-5" />,
    title: "Do aparelho",
    tag: "App",
    text: "Escolha arquivos avulsos ou pastas inteiras. No Android, o seletor oficial (SAF); na PWA desktop, a File System Access API.",
  },
  {
    icon: <IconYoutube className="h-5 w-5" />,
    title: "YouTube",
    tag: "Web e app",
    text: "Na web, assista no player interno e baixe em MP3 com yt-dlp + ffmpeg. No app, a busca usa a API oficial e abre o vídeo no YouTube — sem baixar áudio.",
  },
  {
    icon: <IconArchive className="h-5 w-5" />,
    title: "Internet Archive",
    tag: "App",
    text: "Busque em fontes que autorizam download, confira a licença do item e baixe o áudio direto para a biblioteca do app.",
  },
];

export default function ImportMusic() {
  return (
    <section
      id="importar"
      className="scroll-mt-24 border-t-2 border-ink bg-lime py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Importar músicas"
          tone="ink"
          title="Encha a biblioteca do seu jeito"
          description="A versão web recebe uploads e baixa do YouTube; o app lê pastas do aparelho e baixa apenas de fontes que autorizam. Tudo entra organizado automaticamente nas duas versões."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {sources.map((s) => (
            <Card key={s.title} icon={s.icon} title={s.title} tag={s.tag}>
              {s.text}
            </Card>
          ))}
        </div>
        <div className="mt-6 flex gap-4 rounded-xl border-2 border-ink bg-white p-6 shadow-[4px_4px_0_0_var(--color-ink)]">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border-2 border-ink bg-pink text-ink shadow-[2px_2px_0_0_var(--color-ink)]">
            <IconSearch className="h-5 w-5" />
          </span>
          <p className="text-sm leading-6 text-ink/80">
            <strong className="font-bold text-ink">
              Respeite os direitos autorais.
            </strong>{" "}
            No app, o Vynl não baixa áudio do YouTube: a integração oficial só
            busca, mostra informações e abre links, e os downloads ficam
            restritos a fontes que autorizam, como o Internet Archive. Na
            versão web, o download em MP3 e o YouTube Music usam yt-dlp e
            ffmpeg no seu próprio servidor — baixe apenas conteúdo que você tem
            o direito de usar, respeitando os termos das plataformas.
          </p>
        </div>
      </div>
    </section>
  );
}
