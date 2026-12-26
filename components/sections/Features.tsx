import {
  IconFolder,
  IconGrid,
  IconList,
  IconPalette,
  IconPencil,
  IconPlay,
  IconSmartphone,
  IconYoutube,
} from "../icons";
import Card from "../ui/Card";
import SectionHeading from "../ui/SectionHeading";

const overview = [
  {
    icon: <IconFolder className="h-5 w-5" />,
    title: "Arquivos e pastas",
    tag: "Web e app",
    text: "Na web, envie músicas ou sincronize a pasta public/musics. No app, escolha arquivos ou conecte pastas do aparelho — SAF no Android e File System Access API na PWA desktop.",
  },
  {
    icon: <IconGrid className="h-5 w-5" />,
    title: "Categorias automáticas",
    tag: "Web e app",
    text: "No app, artistas, álbuns, gêneros, pastas, favoritas, recentes e mais reproduzidas. Na web, busca, filtros por gênero e favoritas — tudo a partir dos metadados.",
  },
  {
    icon: <IconPencil className="h-5 w-5" />,
    title: "Metadados e capas",
    tag: "Web e app",
    text: "Título, artista, álbum, gênero, ano, número da faixa e capa são lidos dos arquivos e podem ser editados — com ffprobe e ffmpeg na web e leitura local no app.",
  },
  {
    icon: <IconList className="h-5 w-5" />,
    title: "Playlists, curtidas e histórico",
    tag: "Web e app",
    text: "Curtidas e histórico nas duas versões. Playlists próprias no app e no YouTube Music da web, onde também dá para salvar playlists do YouTube.",
  },
  {
    icon: <IconPlay className="h-5 w-5" />,
    title: "Player completo",
    tag: "Web e app",
    text: "Play/pause, anterior/próxima, fila, aleatório, repetição, volume e seek interativo — com reprodução contínua nas duas versões.",
  },
  {
    icon: <IconYoutube className="h-5 w-5" />,
    title: "YouTube e fontes livres",
    tag: "Web e app",
    text: "Na web, player interno e download em MP3 via yt-dlp. No app, busca pela API oficial e downloads apenas de fontes que autorizam, como o Internet Archive.",
  },
  {
    icon: <IconPalette className="h-5 w-5" />,
    title: "23 temas visuais",
    tag: "Web e app",
    text: "Padrão, Anos 2000, Cyberpunk, Matrix, Neon Noir, Vaporwave e mais, com fundo personalizado. Na web, personagens e GIFs também flutuam pela tela.",
  },
  {
    icon: <IconSmartphone className="h-5 w-5" />,
    title: "PWA e Android",
    tag: "App",
    text: "Instale como PWA offline ou empacote como app Android via Capacitor, com reprodução em segundo plano e controles na tela de bloqueio.",
  },
];

export default function Features() {
  return (
    <section
      id="funcionalidades"
      className="scroll-mt-24 border-t-2 border-ink bg-paper py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Funcionalidades"
          tone="lime"
          title="Tudo o que o Vynl Player faz"
          description="Um player completo para navegador e celular: organiza a biblioteca por metadados, toca em segundo plano no Android, roda no seu servidor na web e dispensa contas e nuvem."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {overview.map((f) => (
            <Card key={f.title} icon={f.icon} title={f.title} tag={f.tag}>
              {f.text}
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
