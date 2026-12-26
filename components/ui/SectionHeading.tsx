const tones = {
  lime: "bg-lime text-ink",
  violet: "bg-violet text-paper",
  pink: "bg-pink text-ink",
  sky: "bg-sky text-ink",
  butter: "bg-butter text-ink",
  ink: "bg-ink text-paper",
  white: "bg-white text-ink",
} as const;

export type SectionTone = keyof typeof tones;

export default function SectionHeading({
  eyebrow,
  title,
  description,
  tone = "lime",
}: {
  eyebrow: string;
  title: string;
  description: string;
  tone?: SectionTone;
}) {
  return (
    <div className="max-w-2xl">
      <p
        className={`inline-flex w-fit items-center gap-2 rounded-md border-2 border-ink px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] shadow-[2px_2px_0_0_var(--color-ink)] ${tones[tone]}`}
      >
        <span aria-hidden className="inline-block h-1.5 w-1.5 bg-current" />
        {eyebrow}
      </p>
      <h2 className="mt-5 font-display text-[1.85rem] font-extrabold leading-[1.06] tracking-[-0.02em] text-ink sm:text-[2.45rem]">
        {title}
      </h2>
      <p className="mt-4 font-display text-[17px] leading-7 text-ash">
        {description}
      </p>
    </div>
  );
}
