/**
 * Hero composition: a constellation of health information converging on a
 * single question. Nodes take their colour from the logo's spectrum by height
 * (cyan at the top, violet at the bottom). Signals travel toward the hub.
 */

type Node = { id: string; x: number; y: number; r: number; label?: string; lx?: number; ly?: number };

const HUB = { x: 352, y: 322 };

const nodes: Node[] = [
  { id: "a", x: 120, y: 112, r: 5, label: "Symptoms", lx: -14, ly: -16 },
  { id: "b", x: 300, y: 70, r: 3.5 },
  { id: "c", x: 470, y: 128, r: 6, label: "History", lx: 14, ly: -12 },
  { id: "d", x: 588, y: 250, r: 3.5 },
  { id: "e", x: 560, y: 420, r: 5.5, label: "Evidence", lx: 14, ly: 4 },
  { id: "f", x: 430, y: 540, r: 3.5 },
  { id: "g", x: 236, y: 520, r: 6, label: "Next steps", lx: -14, ly: 24 },
  { id: "h", x: 96, y: 372, r: 4, label: "Context", lx: -14, ly: 4 },
  { id: "i", x: 214, y: 232, r: 3 },
  { id: "j", x: 470, y: 300, r: 3 },
  { id: "k", x: 330, y: 452, r: 3 },
  { id: "l", x: 196, y: 408, r: 2.5 },
  { id: "m", x: 420, y: 205, r: 2.5 },
  { id: "n", x: 612, y: 556, r: 2.5 },
  { id: "o", x: 40, y: 236, r: 2.5 },
];

const edges: [string, string][] = [
  ["a", "i"],
  ["b", "i"],
  ["b", "m"],
  ["c", "m"],
  ["c", "d"],
  ["d", "j"],
  ["e", "j"],
  ["e", "f"],
  ["f", "k"],
  ["g", "k"],
  ["g", "l"],
  ["h", "l"],
  ["h", "i"],
  ["o", "a"],
  ["o", "h"],
  ["e", "n"],
  ["a", "b"],
  ["c", "j"],
];

/** Edges that carry an animated signal into the hub. */
const spokes = ["a", "c", "e", "g", "h", "i", "j", "k", "m", "l"];

const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));

function spectrum(y: number) {
  // interpolate cyan -> indigo -> violet across the composition height
  const stops = [
    [0, [31, 200, 217]],
    [0.5, [59, 121, 172]],
    [1, [91, 42, 134]],
  ] as const;
  const t = Math.min(1, Math.max(0, (y - 60) / 520));
  const [a, b] = t < 0.5 ? [stops[0], stops[1]] : [stops[1], stops[2]];
  const k = (t - a[0]) / (b[0] - a[0]);
  const c = a[1].map((v, i) => Math.round(v + (b[1][i] - v) * k));
  return `rgb(${c.join(" ")})`;
}

export function HeroNetwork({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 660 640"
      className={className}
      role="img"
      aria-label="Illustration: points of health information — symptoms, history, context, evidence and next steps — connected into a network that converges on a single question."
    >
      <defs>
        <radialGradient id="hub-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#1fc3d4" stopOpacity="0.28" />
          <stop offset="60%" stopColor="#3b79ac" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#3b79ac" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="spoke" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1fc8d9" />
          <stop offset="55%" stopColor="#3b79ac" />
          <stop offset="100%" stopColor="#5b2a86" />
        </linearGradient>
      </defs>

      {/* orbit rings */}
      <g fill="none" stroke="#0f2a3d">
        <circle cx={HUB.x} cy={HUB.y} r="250" strokeOpacity="0.08" />
        <circle cx={HUB.x} cy={HUB.y} r="176" strokeOpacity="0.1" strokeDasharray="2 6" />
        <circle cx={HUB.x} cy={HUB.y} r="104" strokeOpacity="0.14" />
      </g>
      {/* tick marks on the outer orbit */}
      <g stroke="#0f2a3d" strokeOpacity="0.22">
        {Array.from({ length: 48 }, (_, i) => {
          const a = (i / 48) * Math.PI * 2;
          const r1 = 250;
          const r2 = i % 4 === 0 ? 262 : 256;
          return (
            <line
              key={i}
              x1={HUB.x + Math.cos(a) * r1}
              y1={HUB.y + Math.sin(a) * r1}
              x2={HUB.x + Math.cos(a) * r2}
              y2={HUB.y + Math.sin(a) * r2}
            />
          );
        })}
      </g>

      <circle cx={HUB.x} cy={HUB.y} r="170" fill="url(#hub-glow)" />

      {/* mesh edges */}
      <g stroke="#0f2a3d" strokeOpacity="0.16" strokeWidth="1">
        {edges.map(([s, t]) => (
          <line key={s + t} x1={byId[s].x} y1={byId[s].y} x2={byId[t].x} y2={byId[t].y} />
        ))}
      </g>

      {/* spokes into the hub + travelling signals */}
      <g fill="none" strokeLinecap="round">
        {spokes.map((id, i) => {
          const n = byId[id];
          const d = `M${n.x} ${n.y} L${HUB.x} ${HUB.y}`;
          return (
            <g key={id}>
              <path d={d} stroke="url(#spoke)" strokeOpacity="0.38" strokeWidth="1.1" />
              <path
                d={d}
                pathLength={100}
                stroke={spectrum(n.y)}
                strokeWidth="2.2"
                className="anim-signal"
                style={{ ["--len" as string]: 106, animationDelay: `${(i * 0.83) % 5.5}s` }}
              />
            </g>
          );
        })}
      </g>

      {/* nodes */}
      {nodes.map((n, i) => (
        <g
          key={n.id}
          className="anim-float"
          style={{
            animationDelay: `${-i * 0.7}s`,
            ["--fx" as string]: `${((i % 3) - 1) * 3}px`,
            ["--fy" as string]: `${i % 2 ? 4 : -4}px`,
          }}
        >
          {n.r >= 5 && <circle cx={n.x} cy={n.y} r={n.r + 7} fill={spectrum(n.y)} fillOpacity="0.12" />}
          <circle
            cx={n.x}
            cy={n.y}
            r={n.r}
            fill={n.r >= 4 ? spectrum(n.y) : "#fafbf8"}
            stroke={spectrum(n.y)}
            strokeWidth="1.5"
          />
          {n.label && (
            <text
              x={n.x + (n.lx ?? 12)}
              y={n.y + (n.ly ?? 4)}
              textAnchor={(n.lx ?? 12) < 0 ? "end" : "start"}
              className="font-display"
              fontSize="12.5"
              letterSpacing="0.14em"
              fill="#536775"
            >
              {n.label.toUpperCase()}
            </text>
          )}
        </g>
      ))}

      {/* the hub: a question */}
      <g>
        <circle cx={HUB.x} cy={HUB.y} r="46" fill="none" stroke="#087f8c" strokeOpacity="0.5" className="anim-pulse" />
        <circle cx={HUB.x} cy={HUB.y} r="46" fill="#0f2a3d" />
        <circle cx={HUB.x} cy={HUB.y} r="46" fill="none" stroke="url(#spoke)" strokeWidth="2" />
        <text
          x={HUB.x}
          y={HUB.y + 16}
          textAnchor="middle"
          className="font-display"
          fontSize="46"
          fontWeight="500"
          fill="#fafbf8"
        >
          ?
        </text>
      </g>

      {/* figure caption, editorial-style */}
      <g className="font-display" fontSize="11" letterSpacing="0.16em" fill="#536775">
        <text x="652" y="24" textAnchor="end">
          FIG. 00 — CONNECTED QUESTIONS
        </text>
        <line x1="652" y1="34" x2="560" y2="34" stroke="#536775" strokeOpacity="0.4" />
      </g>
    </svg>
  );
}
