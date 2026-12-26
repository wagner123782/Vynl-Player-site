import type { ReactNode } from "react";
import Tag from "./Tag";

const tileTones: Record<string, string> = {
  Web: "bg-sky",
  App: "bg-lime",
  "Web e app": "bg-butter",
};

export default function Card({
  icon,
  title,
  tag,
  children,
}: {
  icon: ReactNode;
  title: string;
  tag?: string;
  children: ReactNode;
}) {
  const tileTone = tag ? (tileTones[tag] ?? "bg-lime") : "bg-lime";
  return (
    <article className="group flex h-full flex-col rounded-xl border-2 border-ink bg-white p-5 shadow-[4px_4px_0_0_var(--color-ink)] transition duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[7px_7px_0_0_var(--color-ink)]">
      <div className="flex items-start justify-between gap-3">
        <span
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border-2 border-ink text-ink shadow-[2px_2px_0_0_var(--color-ink)] transition duration-200 group-hover:-rotate-3 ${tileTone}`}
        >
          {icon}
        </span>
        {tag ? <Tag>{tag}</Tag> : null}
      </div>
      <h3 className="mt-4 font-display text-[16px] font-bold leading-snug tracking-tight text-ink">
        {title}
      </h3>
      <p className="mt-2 text-sm leading-6 text-ash">{children}</p>
    </article>
  );
}
