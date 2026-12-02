export type CrewMember = { color: string };

/* Black x gray identity: silver and white pointers, with a touch of red. */
const PALETTE = [
  "#F5F5F7", // white
  "#C7C7CC", // silver
  "#8E8E93", // gray
  "#E5E5EA", // light gray
  "#AEAEB2", // mid gray
  "#FF3B30", // red touch
];

/* Entry gate: 60 cursors in four squads of 15 (one per screen corner). */
export const INTRO_CREW: CrewMember[] = Array.from({ length: 60 }, (_, i) => ({
  color: PALETTE[i % PALETTE.length]!,
}));

export const BUILD_CREW: CrewMember[] = Array.from({ length: 128 }, (_, i) => ({
  color: PALETTE[i % PALETTE.length]!,
}));

export function launchPoint(i: number, total: number, w: number, h: number) {
  const ring = (i / total) * Math.PI * 2 - Math.PI / 2;
  const pad = 130;
  const rx = w / 2 + pad;
  const ry = h / 2 + pad;
  const cos = Math.cos(ring);
  const sin = Math.sin(ring);
  const scale = 1 / Math.max(Math.abs(cos) / rx, Math.abs(sin) / ry);
  return { x: w / 2 + cos * scale, y: h / 2 + sin * scale };
}
