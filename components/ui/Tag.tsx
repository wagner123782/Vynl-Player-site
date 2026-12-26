import type { ReactNode } from "react";

const tones: Record<string, string> = {
  Web: "bg-white",
  App: "bg-ink text-paper",
  "Web e app": "bg-butter",
  "Web · PC": "bg-sky",
};

export default function Tag({ children }: { children: ReactNode }) {
  const tone = typeof children === "string" ? tones[children] : undefined;
  return (
    <span
      className={`inline-flex shrink-0 items-center rounded-md border-2 border-ink px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] shadow-[2px_2px_0_0_var(--color-ink)] ${
        tone ?? "bg-white text-ink"
      }`}
    >
      {children}
    </span>
  );
}
