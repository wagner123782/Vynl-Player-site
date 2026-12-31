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

export function IconDownload(p: IconProps) {
  return (
    <svg {...stroke} {...p}>
      <path d="M12 3v12" />
      <path d="m7 10 5 5 5-5" />
      <path d="M5 21h14" />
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

export function IconYoutube(p: IconProps) {
  return (
    <svg {...stroke} {...p}>
      <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
      <path d="m10.5 9.5 4.5 2.5-4.5 2.5Z" fill="currentColor" stroke="none" />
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
