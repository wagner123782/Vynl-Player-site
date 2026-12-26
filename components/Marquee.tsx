import { IconStar } from "./icons";

const items = [
  "Sem anúncios",
  "Sem conta",
  "Sem nuvem",
  "Web + Android",
  "23 temas",
  "Offline no bolso",
  "Seu som, suas regras",
];

export default function Marquee() {
  return (
    <div className="relative overflow-hidden border-y-2 border-ink bg-ink py-3.5">
      <div className="flex w-max animate-[marquee_32s_linear_infinite] gap-8 pr-8 motion-reduce:animate-none">
        {[0, 1].map((copy) => (
          <div
            key={copy}
            aria-hidden={copy === 1}
            className="flex shrink-0 items-center gap-8"
          >
            {items.map((item) => (
              <span
                key={item}
                className="flex shrink-0 items-center gap-3 font-mono text-xs font-bold uppercase tracking-[0.18em] text-paper"
              >
                {item}
                <IconStar className="h-3.5 w-3.5 text-paper/45" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
