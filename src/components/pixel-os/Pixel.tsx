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
const hill = (x: number, a: number, b: number, p: number) =>
  a +
  Math.round(b * Math.abs(Math.sin(x * 0.35 + p)) + 2 * Math.cos(x * 1.1 + p));

/** Pixel-art sunset used as the lock screen wallpaper. */
export function Wallpaper() {
  const sun: [number, number][] = [];
  for (let dy = -5; dy <= 5; dy++)
    for (let dx = -5; dx <= 5; dx++)
      if (dx * dx + dy * dy <= 26) sun.push([18 + dx, 52 + dy]);
  const xs = Array.from({ length: 36 }, (_, i) => i);
  return (
    <svg
      viewBox="0 0 36 76"
      preserveAspectRatio="xMidYMid slice"
      shapeRendering="crispEdges"
      className="absolute inset-0 h-full w-full"
      aria-hidden
    >
      {SKY.map((c, i) => (
        <rect key={c} x={0} y={i * 10} width={36} height={10} fill={c} />
      ))}
      {Array.from({ length: 26 }, (_, i) => (
        <rect
          key={i}
          x={(i * 17 + 5) % 36}
          y={(i * 13 + 3) % 34}
          width={1}
          height={1}
          fill="#fff4d6"
        />
      ))}
      {sun.map(([x, y]) => (
        <rect
          key={`${x}-${y}`}
          x={x}
          y={y}
          width={1}
          height={1}
          fill="#ffe29a"
        />
      ))}
      {xs.map((x) => {
        const h = hill(x, 16, 5, 0);
        return (
          <rect
            key={`a${x}`}
            x={x}
            y={76 - h}
            width={1}
            height={h}
            fill="#4a2470"
          />
        );
      })}
      {xs.map((x) => {
        const h = hill(x, 8, 4, 1);
        return (
          <rect
            key={`b${x}`}
            x={x}
            y={76 - h}
            width={1}
            height={h}
            fill="#1b1030"
          />
        );
      })}
    </svg>
  );
}
