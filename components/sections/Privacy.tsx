import Card from "../ui/Card";
import SectionHeading from "../ui/SectionHeading";
import {
  IconDatabase,
  IconShield,
  IconTerminal,
  IconTrash,
} from "../icons";

const privacy = [
  {
    icon: <IconDatabase className="h-5 w-5" />,
    title: "No app: IndexedDB + localStorage",
    tag: "App",
    text: "Áudio, capas e handles de pastas ficam no IndexedDB vynl-mobile; biblioteca, playlists, curtidas, histórico, fila e ajustes na chave vynl.mobile.v1 do localStorage.",
  },
  {
    icon: <IconTerminal className="h-5 w-5" />,
    title: "Na web: SQLite no seu servidor",
    tag: "Web",
    text: "Músicas e capas ficam em public/musics e public/covers; a biblioteca, favoritas, playlists do YouTube Music e histórico ficam em database/biblioteca.sqlite, dentro da sua instalação.",
  },
  {
    icon: <IconShield className="h-5 w-5" />,
    title: "Sem conta e sem telemetria",
    tag: "Web e app",
    text: "Nenhuma das versões pede login nem envia dados para serviços de terceiros. Acessos externos são opcionais: API oficial do YouTube (com sua chave) e Internet Archive no app; yt-dlp/ffmpeg sob demanda na web.",
  },
  {
    icon: <IconTrash className="h-5 w-5" />,
    title: "Apagar tudo",
    tag: "Web e app",
    text: "No app, Ajustes → Apagar biblioteca remove músicas, capas, playlists e histórico. Na web, exclua as músicas pelo app ou remova o banco e os arquivos do seu servidor.",
  },
];

export default function Privacy() {
  return (
    <section
      id="privacidade"
      className="scroll-mt-24 border-t-2 border-ink bg-paper py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Dados e privacidade"
          tone="sky"
          title="Sem conta. Sem nuvem. Sem anúncios."
          description="As duas versões foram feitas para seus dados ficarem com você: o app guarda tudo no aparelho e a versão web roda no seu próprio servidor. Você decide o que entra, o que sai e quando apagar."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {privacy.map((p) => (
            <Card key={p.title} icon={p.icon} title={p.title} tag={p.tag}>
              {p.text}
            </Card>
          ))}
        </div>
        <p className="mt-6 rounded-xl border-2 border-dashed border-ink/70 bg-white/70 p-5 text-sm leading-6 text-ash">
          No app Android, o acesso às pastas usa permissões persistidas do SAF,
          concedidas no seletor do sistema. Podem ser revogadas em Ajustes do
          Android → Apps → Vynl → Arquivos/mídia, ou removendo a pasta em
          Biblioteca → Pastas. Sem internet, o app funciona offline com a
          biblioteca local; a versão web depende apenas do seu próprio
          servidor.
        </p>
      </div>
    </section>
  );
}
