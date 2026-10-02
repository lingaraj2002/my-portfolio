import type { SVGProps } from "react";

/** Draws an 8x8 bitmap ("#" = filled pixel) as crisp SVG. */
export function PixelIcon({
  rows,
  color = "#fff4d6",
  ...props
}: { rows: string[]; color?: string } & SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 8 8" shapeRendering="crispEdges" {...props}>
      {rows.flatMap((row, y) =>
        [...row].map((c, x) =>
          c === "#" ? (
            <rect
              key={`${x}-${y}`}
              x={x}
              y={y}
              width={1}
              height={1}
              fill={color}
            />
          ) : null,
        ),
      )}
    </svg>
  );
}

const AVATAR = [
  "....6666....",
  "...666666...",
  "..66666666..",
  "..66ssssss..",
  "..6s0ss0s6..",
  "..ssssssss..",
  "..ss.ss.ss..",
  "...ssssss...",
  "....cccc....",
  "..cccccccc..",
  ".cccccccccc.",
  ".cc.cccc.cc.",
];

export function PixelAvatar({
  color,
  className,
}: {
  color: string;
  className?: string;
}) {
  const map: Record<string, string> = {
    "6": "#5a2a7a",
    s: "#ffcf9f",
    "0": "#1b1030",
    c: color,
  };
  return (
    <svg
      viewBox="0 0 12 12"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden
    >
      {AVATAR.flatMap((row, y) =>
        [...row].map((k, x) =>
          map[k] ? (
            <rect
              key={`${x}-${y}`}
              x={x}
              y={y}
              width={1}
              height={1}
              fill={map[k]}
            />
          ) : null,
        ),
      )}
    </svg>
  );
}

/* ---------------------------------------------------------------- */
/* Wallpaper                                                         */
/* ---------------------------------------------------------------- */

const W = 36;
const H = 76;

const SKY = [
  "#2b1a52",
  "#3d2268",
  "#5a2a7a",
  "#8a3a86",
  "#c0508a",
  "#f2706f",
  "#ffa062",
  "#ffd166",
];

/** Tiny seeded RNG so the skyline is identical on server and client. */
const rng = (seed: number) => {
  let s = seed;
  return () => (s = (s * 1664525 + 1013904223) % 4294967296) / 4294967296;
};

type Building = { x: number; w: number; h: number };

function skyline(
  seed: number,
  minW: number,
  maxW: number,
  minH: number,
  maxH: number,
): Building[] {
  const r = rng(seed);
  const out: Building[] = [];
  let x = -1;
  while (x < W) {
    const w = minW + Math.floor(r() * (maxW - minW + 1));
    const h = minH + Math.floor(r() * (maxH - minH + 1));
    out.push({ x, w, h });
    x += w;
  }
  return out;
}

const FAR = skyline(7, 2, 4, 14, 22);
const NEAR = skyline(21, 3, 5, 9, 15);

/**
 * Stars as [x, y, kind]. kind 0 = single pixel, 1 = plus shape.
 * Rows 7-19 are left empty on purpose: that's where the clock and date sit.
 */
const STARS: [number, number, 0 | 1][] = [
  [3, 2, 0],
  [16, 24, 1],
  [22, 1, 0],
  [29, 21, 1],
  [24, 5, 0],
  [6, 6, 0],
  [33, 22, 0],
  [2, 21, 1],
  [9, 26, 0],
  [18, 23, 0],
  [27, 28, 1],
  [14, 31, 0],
  [5, 34, 0],
  [31, 34, 0],
  [22, 36, 0],
  [12, 38, 0],
  [34, 40, 0],
];

/** One <path> for a list of pixels: far fewer DOM nodes than one <rect> per pixel. */
const cells = (pts: [number, number][]) =>
  pts.map(([x, y]) => `M${x} ${y}h1v1h-1z`).join("");

const XS = Array.from({ length: W }, (_, i) => i);

// 2-row checkerboard above every band edge: a clean 8-bit seam (one path per band)
const DITHER = SKY.slice(1).map((_, k) => {
  const edge = (k + 1) * 10;
  return cells(XS.map((x) => [x, x % 2 === 0 ? edge - 2 : edge - 1]));
});

// Retro sun: hard-edged disc with gaps cut through the lower half
const SUN_TOP: [number, number][] = [];
const SUN_LOW: [number, number][] = [];
for (let dy = -5; dy <= 5; dy++) {
  if (dy === 2 || dy === 4) continue;
  for (let dx = -5; dx <= 5; dx++) {
    if (dx * dx + dy * dy <= 26)
      (dy <= 0 ? SUN_TOP : SUN_LOW).push([18 + dx, 52 + dy]);
  }
}
const SUN_TOP_D = cells(SUN_TOP);
const SUN_LOW_D = cells(SUN_LOW);

const STAR_D = STARS.map(([x, y, kind]) =>
  cells(
    kind === 1
      ? [
          [x, y],
          [x - 1, y],
          [x + 1, y],
          [x, y - 1],
          [x, y + 1],
        ]
      : [[x, y]],
  ),
);

const WINDOW_D = NEAR.map((b) => {
  if (b.h < 12 || b.w < 3) return "";
  const pts: [number, number][] = [[Math.max(0, b.x + 1), H - b.h + 2]];
  if (b.w >= 4 && b.h >= 14) pts.push([b.x + b.w - 2, H - b.h + 4]);
  return cells(pts);
});

/** Pixel-art sunset wallpaper (~60 DOM nodes instead of several hundred). */
export function Wallpaper() {
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid slice"
      shapeRendering="crispEdges"
      className="absolute inset-0 h-full w-full"
      aria-hidden
    >
      {SKY.map((c, i) => (
        <rect key={c} x={0} y={i * 10} width={W} height={10} fill={c} />
      ))}
      {DITHER.map((d, k) => (
        <path key={`dither${k}`} d={d} fill={SKY[k + 1]} />
      ))}

      {STAR_D.map((d, i) => (
        <path
          key={`star${i}`}
          d={d}
          fill="#fff4d6"
          className={i % 3 === 0 ? undefined : "px-twinkle"}
          style={{ animationDelay: `${((i * 37) % 200) / 100}s` }}
        />
      ))}

      <g className="px-sunrise">
        <path d={SUN_TOP_D} fill="#ffe29a" />
        <path d={SUN_LOW_D} fill="#ffd166" />
      </g>

      {/* far skyline: lighter */}
      {FAR.map((b, i) => (
        <rect
          key={`far${i}`}
          x={b.x}
          y={H - b.h}
          width={b.w}
          height={b.h}
          fill="#4a2470"
        />
      ))}

      {/* near skyline: darker, with lit windows */}
      {NEAR.map((b, i) => (
        <g key={`near${i}`}>
          <rect x={b.x} y={H - b.h} width={b.w} height={b.h} fill="#1b1030" />
          {WINDOW_D[i] && (
            <path
              d={WINDOW_D[i]}
              fill="#ffd166"
              className={i % 3 === 0 ? "px-win" : undefined}
              style={{ animationDelay: `${i * 0.7}s` }}
            />
          )}
        </g>
      ))}
    </svg>
  );
}
