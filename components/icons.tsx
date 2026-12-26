import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  viewBox: "0 0 24 24",
} as const;

export function IconFolder(p: IconProps) {
  return (
    <svg {...stroke} {...p}>
      <path d="M3 18V6a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" />
    </svg>
  );
}

export function IconGrid(p: IconProps) {
  return (
    <svg {...stroke} {...p}>
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" />
    </svg>
  );
}

export function IconDownload(p: IconProps) {
  return (
    <svg {...stroke} {...p}>
      <path d="M12 3v12" />
      <path d="m7 10 5 5 5-5" />
      <path d="M5 21h14" />
    </svg>
  );
}

export function IconPencil(p: IconProps) {
  return (
    <svg {...stroke} {...p}>
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
    </svg>
  );
}

export function IconPlay(p: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
      <path d="M7 4.8v14.4a1 1 0 0 0 1.54.84l11.2-7.2a1 1 0 0 0 0-1.68L8.54 3.96A1 1 0 0 0 7 4.8Z" />
    </svg>
  );
}

export function IconPause(p: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
      <rect x="6.5" y="4.5" width="3.6" height="15" rx="1.2" />
      <rect x="13.9" y="4.5" width="3.6" height="15" rx="1.2" />
    </svg>
  );
}

export function IconSkipBack(p: IconProps) {
  return (
    <svg {...stroke} {...p}>
      <path d="M20 5v14L9 12l11-7Z" />
      <path d="M5 5v14" />
    </svg>
  );
}

export function IconSkipForward(p: IconProps) {
  return (
    <svg {...stroke} {...p}>
      <path d="M4 5v14l11-7L4 5Z" />
      <path d="M19 5v14" />
    </svg>
  );
}

export function IconShuffle(p: IconProps) {
  return (
    <svg {...stroke} {...p}>
      <path d="M16 4h4v4" />
      <path d="M4 20 20 4" />
      <path d="M16 20h4v-4" />
      <path d="m15 15 5 5" />
      <path d="m4 4 5 5" />
    </svg>
  );
}

export function IconRepeat(p: IconProps) {
  return (
    <svg {...stroke} {...p}>
      <path d="m17 2 4 4-4 4" />
      <path d="M3 11v-1a4 4 0 0 1 4-4h14" />
      <path d="m7 22-4-4 4-4" />
      <path d="M21 13v1a4 4 0 0 1-4 4H3" />
    </svg>
  );
}

export function IconVolume(p: IconProps) {
  return (
    <svg {...stroke} {...p}>
      <path d="M11 5 6.5 9H3v6h3.5L11 19V5Z" />
      <path d="M15 9.5a4 4 0 0 1 0 5" />
      <path d="M17.8 7a8 8 0 0 1 0 10" />
    </svg>
  );
}

export function IconMusicNote(p: IconProps) {
  return (
    <svg {...stroke} {...p}>
      <path d="M9 18V6l11-2v12" />
      <circle cx="6.5" cy="18" r="2.5" />
      <circle cx="17.5" cy="16" r="2.5" />
    </svg>
  );
}

export function IconList(p: IconProps) {
  return (
    <svg {...stroke} {...p}>
      <path d="M8.5 6h12" />
      <path d="M8.5 12h12" />
      <path d="M8.5 18h12" />
      <path d="M4 6h.01" />
      <path d="M4 12h.01" />
      <path d="M4 18h.01" />
    </svg>
  );
}

export function IconSearch(p: IconProps) {
  return (
    <svg {...stroke} {...p}>
      <circle cx="11" cy="11" r="7" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  );
}

export function IconSort(p: IconProps) {
  return (
    <svg {...stroke} {...p}>
      <path d="M7 4v16" />
      <path d="m3 8 4-4 4 4" />
      <path d="M17 20V4" />
      <path d="m13 16 4 4 4-4" />
    </svg>
  );
}

export function IconYoutube(p: IconProps) {
  return (
    <svg {...stroke} {...p}>
      <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
      <path d="m10.5 9.5 4.5 2.5-4.5 2.5Z" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function IconArchive(p: IconProps) {
  return (
    <svg {...stroke} {...p}>
      <rect x="3" y="4" width="18" height="4.5" rx="1" />
      <path d="M5 8.5V18a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8.5" />
      <path d="M10 12.5h4" />
    </svg>
  );
}

export function IconAndroid(p: IconProps) {
  return (
    <svg {...stroke} {...p}>
      <path d="M7 16.5a5 5 0 0 1 10 0V18H7v-1.5Z" />
      <path d="M9 7 7.6 4.8" />
      <path d="m15 7 1.4-2.2" />
      <path d="M9.5 13.5h.01" />
      <path d="M14.5 13.5h.01" />
    </svg>
  );
}

export function IconSmartphone(p: IconProps) {
  return (
    <svg {...stroke} {...p}>
      <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
      <path d="M11 18.5h2" />
    </svg>
  );
}

export function IconShield(p: IconProps) {
  return (
    <svg {...stroke} {...p}>
      <path d="M12 22s8-3.6 8-10V5.5L12 2.5 4 5.5V12c0 6.4 8 10 8 10Z" />
      <path d="m9 11.5 2 2 4-4.5" />
    </svg>
  );
}

export function IconDatabase(p: IconProps) {
  return (
    <svg {...stroke} {...p}>
      <ellipse cx="12" cy="5.5" rx="8.5" ry="3" />
      <path d="M3.5 5.5v13c0 1.7 3.8 3 8.5 3s8.5-1.3 8.5-3v-13" />
      <path d="M3.5 12c0 1.7 3.8 3 8.5 3s8.5-1.3 8.5-3" />
    </svg>
  );
}

export function IconPalette(p: IconProps) {
  return (
    <svg {...stroke} {...p}>
      <circle cx="12" cy="12" r="9" />
      <circle cx="8.5" cy="10" r="1.2" fill="currentColor" stroke="none" />
      <circle cx="12" cy="7.5" r="1.2" fill="currentColor" stroke="none" />
      <circle cx="15.5" cy="10" r="1.2" fill="currentColor" stroke="none" />
      <circle cx="9.5" cy="14.5" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function IconHeart(p: IconProps) {
  return (
    <svg {...stroke} {...p}>
      <path d="M12 21s-8-4.9-8-11a4.8 4.8 0 0 1 8-3.4A4.8 4.8 0 0 1 20 10c0 6.1-8 11-8 11Z" />
    </svg>
  );
}

export function IconClock(p: IconProps) {
  return (
    <svg {...stroke} {...p}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.5 2" />
    </svg>
  );
}

export function IconCheck(p: IconProps) {
  return (
    <svg {...stroke} {...p}>
      <path d="m4.5 12.5 5 5 10-11" />
    </svg>
  );
}

export function IconAlert(p: IconProps) {
  return (
    <svg {...stroke} {...p}>
      <path d="M12 3.5 2.8 19.5h18.4L12 3.5Z" />
      <path d="M12 10v4" />
      <path d="M12 17.2h.01" />
    </svg>
  );
}

export function IconTrash(p: IconProps) {
  return (
    <svg {...stroke} {...p}>
      <path d="M4 7h16" />
      <path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
      <path d="m6.5 7 .9 12.1a1 1 0 0 0 1 .9h7.2a1 1 0 0 0 1-.9L17.5 7" />
    </svg>
  );
}

export function IconTerminal(p: IconProps) {
  return (
    <svg {...stroke} {...p}>
      <path d="m5 8 4 4-4 4" />
      <path d="M12 16h7" />
    </svg>
  );
}

export function IconArrowRight(p: IconProps) {
  return (
    <svg {...stroke} {...p}>
      <path d="M4 12h15" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

export function IconGlobe(p: IconProps) {
  return (
    <svg {...stroke} {...p}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18" />
      <path d="M12 3a14.5 14.5 0 0 1 0 18 14.5 14.5 0 0 1 0-18Z" />
    </svg>
  );
}

export function IconSparkles(p: IconProps) {
  return (
    <svg {...stroke} {...p}>
      <path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z" />
      <path d="m19 15 .9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15Z" />
    </svg>
  );
}

export function IconStar(p: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
      <path d="M12 1.6c.86 5.7 3.5 8.34 9.2 9.2-5.7.86-8.34 3.5-9.2 9.2-.86-5.7-3.5-8.34-9.2-9.2 5.7-.86 8.34-3.5 9.2-9.2Z" />
    </svg>
  );
}