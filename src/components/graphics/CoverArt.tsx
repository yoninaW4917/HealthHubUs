import { round, seeded } from "@/lib/random";

/**
 * Editorial cover graphics for blog articles that have no cover image.
 * Each variant is abstract and chosen to reflect what an article is about,
 * without implying data the article does not contain.
 *
 *   circuit   — connected systems, digital infrastructure
 *   compare   — several systems side by side
 *   timeline  — a span of time (renders `marks` ticks, e.g. 17 months)
 *   signal    — a rhythm interrupted by a long pause (delay)
 *   threshold — many people, one narrow point of access
 *   network   — general fallback
 */
export type CoverArtVariant = "circuit" | "compare" | "timeline" | "signal" | "threshold" | "network";

type Props = {
  variant?: CoverArtVariant;
  seed: string;
  className?: string;
  /** dark = navy background, light = paper/mint */
  tone?: "dark" | "light";
  marks?: number;
};

const W = 800;
const H = 500;

export function CoverArt({ variant = "network", seed, className = "", tone = "light", marks = 17 }: Props) {
  const dark = tone === "dark";
  const bg = dark ? "#0f2a3d" : "#edf8f4";
  const fg = dark ? "#fafbf8" : "#0f2a3d";
  const dots = dark ? "rgb(255 255 255 / 0.1)" : "rgb(15 42 61 / 0.12)";
  const gid = `cv-${tone}-${seed.replace(/[^a-z0-9]/gi, "").slice(0, 24)}`;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
      <defs>
        <pattern id={`${gid}-dots`} width="20" height="20" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1" fill={dots} />
        </pattern>
        <linearGradient id={`${gid}-sp`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1fc8d9" />
          <stop offset="52%" stopColor="#3b79ac" />
          <stop offset="100%" stopColor="#5b2a86" />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill={bg} />
      <rect width={W} height={H} fill={`url(#${gid}-dots)`} />
      {variant === "circuit" && <Circuit seed={seed} fg={fg} sp={`url(#${gid}-sp)`} />}
      {variant === "compare" && <Compare fg={fg} sp={`url(#${gid}-sp)`} gid={gid} />}
      {variant === "timeline" && <Timeline fg={fg} sp={`url(#${gid}-sp)`} marks={marks} />}
      {variant === "signal" && <Signal fg={fg} sp={`url(#${gid}-sp)`} />}
      {variant === "threshold" && <Threshold seed={seed} fg={fg} />}
      {variant === "network" && <Circuit seed={seed} fg={fg} sp={`url(#${gid}-sp)`} loose />}
    </svg>
  );
}

function Circuit({ seed, fg, sp, loose = false }: { seed: string; fg: string; sp: string; loose?: boolean }) {
  const rand = seeded(seed);
  const cols = 9;
  const rows = 5;
  const gx = 84;
  const gy = 84;
  const ox = (W - (cols - 1) * gx) / 2;
  const oy = (H - (rows - 1) * gy) / 2;
  const nodes: { x: number; y: number; on: boolean }[] = [];
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++) {
      const jitter = loose ? 18 : 0;
      nodes.push({
        x: round(ox + c * gx + (rand() - 0.5) * jitter),
        y: round(oy + r * gy + (rand() - 0.5) * jitter),
        on: rand() > 0.55,
      });
    }
  const segs: string[] = [];
  nodes.forEach((n, i) => {
    const c = i % cols;
    if (c < cols - 1 && rand() > 0.35) segs.push(`M${n.x} ${n.y}L${nodes[i + 1].x} ${nodes[i + 1].y}`);
    if (i + cols < nodes.length && rand() > 0.55) segs.push(`M${n.x} ${n.y}L${nodes[i + cols].x} ${nodes[i + cols].y}`);
  });
  // a highlighted route crossing the grid
  const route = [0, 1, 10, 11, 12, 21, 22, 23, 32, 33, 34, 35].map((i) => nodes[Math.min(i + 9, nodes.length - 1)]);
  const routeD = route.map((p, i) => `${i ? "L" : "M"}${p.x} ${p.y}`).join("");
  return (
    <g>
      <path d={segs.join("")} stroke={fg} strokeOpacity="0.18" strokeWidth="1.2" fill="none" />
      <path d={routeD} stroke={sp} strokeWidth="3" fill="none" strokeLinejoin="round" strokeLinecap="round" />
      {nodes.map((n, i) => (
        <circle
          key={i}
          cx={n.x}
          cy={n.y}
          r={n.on ? 4.5 : 2.5}
          fill={n.on ? fg : "none"}
          stroke={fg}
          strokeOpacity={n.on ? 0.7 : 0.35}
          fillOpacity={0.75}
        />
      ))}
      {route.map((p, i) => (
        <circle key={`r${i}`} cx={p.x} cy={p.y} r="6" fill="#fafbf8" stroke={sp} strokeWidth="2.5" />
      ))}
    </g>
  );
}

function Compare({ fg, sp, gid }: { fg: string; sp: string; gid: string }) {
  const labels = ["CA", "BR", "CN", "DE"];
  const colW = 120;
  const gap = 46;
  const x0 = (W - (colW * 4 + gap * 3)) / 2;
  const top = 92;
  const bottom = 402;
  return (
    <g>
      {labels.map((l, i) => {
        const x = x0 + i * (colW + gap);
        const id = `${gid}-${l}`;
        return (
          <g key={l}>
            <clipPath id={id}>
              <rect x={x} y={top} width={colW} height={bottom - top} rx="60" />
            </clipPath>
            <rect
              x={x}
              y={top}
              width={colW}
              height={bottom - top}
              rx="60"
              fill="none"
              stroke={i === 0 ? sp : fg}
              strokeOpacity={i === 0 ? 1 : 0.35}
              strokeWidth={i === 0 ? 2.5 : 1.2}
            />
            <g clipPath={`url(#${id})`} stroke={fg} strokeOpacity="0.28" fill="none">
              {i === 0 &&
                Array.from({ length: 16 }, (_, k) => (
                  <line key={k} x1={x} y1={top + k * 20} x2={x + colW} y2={top + k * 20 + 40} />
                ))}
              {i === 1 &&
                Array.from({ length: 6 }, (_, k) =>
                  Array.from({ length: 15 }, (_, j) => (
                    <circle
                      key={`${k}-${j}`}
                      cx={x + 14 + k * 19}
                      cy={top + 12 + j * 20}
                      r="2.2"
                      fill={fg}
                      fillOpacity="0.35"
                      stroke="none"
                    />
                  )),
                )}
              {i === 2 &&
                Array.from({ length: 14 }, (_, k) => (
                  <line key={k} x1={x} y1={top + 10 + k * 22} x2={x + colW} y2={top + 10 + k * 22} />
                ))}
              {i === 3 &&
                Array.from({ length: 9 }, (_, k) => (
                  <path key={k} d={`M${x} ${top + 30 + k * 34} q ${colW / 4} -16 ${colW / 2} 0 t ${colW / 2} 0`} />
                ))}
            </g>
            <text
              x={x + colW / 2}
              y={bottom + 34}
              textAnchor="middle"
              className="font-display"
              fontSize="15"
              letterSpacing="0.2em"
              fill={fg}
              fillOpacity="0.7"
            >
              {l}
            </text>
          </g>
        );
      })}
    </g>
  );
}

function Timeline({ fg, sp, marks }: { fg: string; sp: string; marks: number }) {
  const x0 = 90;
  const x1 = W - 90;
  const y = 330;
  const step = (x1 - x0) / (marks - 1);
  return (
    <g>
      <line x1={x0} y1={y} x2={x1} y2={y} stroke={fg} strokeOpacity="0.35" />
      <path
        d={`M${x0} ${y} C ${x0 + 160} ${y - 300}, ${x1 - 160} ${y - 300}, ${x1} ${y}`}
        fill="none"
        stroke={sp}
        strokeWidth="3"
      />
      {Array.from({ length: marks }, (_, i) => {
        const x = x0 + i * step;
        const big = i === 0 || i === marks - 1;
        return (
          <g key={i}>
            <line
              x1={x}
              y1={y - (big ? 18 : 10)}
              x2={x}
              y2={y + (big ? 18 : 10)}
              stroke={fg}
              strokeOpacity={big ? 0.9 : 0.45}
              strokeWidth={big ? 2 : 1.2}
            />
            <text
              x={x}
              y={y + 44}
              textAnchor="middle"
              className="font-display"
              fontSize="12"
              fill={fg}
              fillOpacity={big ? 0.85 : 0.4}
            >
              {String(i + 1).padStart(2, "0")}
            </text>
          </g>
        );
      })}
      <circle cx={x0} cy={y} r="8" fill="#1fc3d4" />
      <circle cx={x1} cy={y} r="8" fill="#5b2a86" />
    </g>
  );
}

function Signal({ fg, sp }: { fg: string; sp: string }) {
  const y = 260;
  const beat = (x: number) =>
    `L${x} ${y} L${x + 10} ${y - 18} L${x + 20} ${y + 10} L${x + 30} ${y - 92} L${x + 42} ${y + 46} L${x + 54} ${y} `;
  const d = `M40 ${y} ${beat(80)} L170 ${y} ${beat(190)} L282 ${y} L560 ${y} ${beat(580)} L670 ${y} ${beat(690)} L760 ${y}`;
  return (
    <g>
      <path d={d} fill="none" stroke={sp} strokeWidth="3" strokeLinejoin="round" />
      {/* the pause */}
      <g stroke={fg} strokeOpacity="0.4">
        <line x1="300" y1={y + 64} x2="540" y2={y + 64} />
        <line x1="300" y1={y + 56} x2="300" y2={y + 72} />
        <line x1="540" y1={y + 56} x2="540" y2={y + 72} />
      </g>
      <text
        x="420"
        y={y + 96}
        textAnchor="middle"
        className="font-display"
        fontSize="13"
        letterSpacing="0.22em"
        fill={fg}
        fillOpacity="0.6"
      >
        WAITING
      </text>
    </g>
  );
}

function Threshold({ seed, fg }: { seed: string; fg: string }) {
  const rand = seeded(seed);
  const wallX = 520;
  const gapY = 250;
  const left = Array.from({ length: 120 }, () => {
    const x = 60 + rand() * 420;
    const spread = 40 + ((x - 60) / 420) * -10 + (1 - (x - 60) / 420) * 170;
    return { x: round(x), y: round(gapY + (rand() - 0.5) * 2 * spread), r: round(2 + rand() * 3) };
  });
  const right = Array.from({ length: 7 }, (_, i) => ({ x: 580 + i * 26 + rand() * 10, y: gapY + (rand() - 0.5) * 30 }));
  return (
    <g>
      <line x1={wallX} y1="40" x2={wallX} y2={gapY - 18} stroke={fg} strokeOpacity="0.6" strokeWidth="2" />
      <line x1={wallX} y1={gapY + 18} x2={wallX} y2={H - 40} stroke={fg} strokeOpacity="0.6" strokeWidth="2" />
      {left.map((p, i) => (
        <circle
          key={i}
          cx={p.x}
          cy={p.y}
          r={p.r}
          fill={i % 9 === 0 ? "#5b2a86" : i % 5 === 0 ? "#3b79ac" : fg}
          fillOpacity={0.25 + (p.x / 520) * 0.5}
        />
      ))}
      {right.map((p, i) => (
        <circle key={`r${i}`} cx={round(p.x)} cy={round(p.y)} r="4.5" fill="#087f8c" />
      ))}
      <circle cx={wallX} cy={gapY} r="26" fill="none" stroke="#1fc3d4" strokeWidth="2" />
    </g>
  );
}
