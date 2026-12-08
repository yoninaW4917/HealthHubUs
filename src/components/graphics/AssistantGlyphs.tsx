import { round, seeded } from "@/lib/random";

/* --------------------------------------------------------------------------
   NeuroRisk — "Neural field"
   Organic contour lines (like a topographic map of a hemisphere) threaded by
   a small network. Violet/indigo end of the brand spectrum, on dark.
   -------------------------------------------------------------------------- */

function contourPoint(r: number, phase: number, wob: number, t: number) {
  const k = 1 + wob * Math.sin(3 * t + phase) + wob * 0.6 * Math.sin(5 * t - phase * 1.7) + 0.05 * Math.cos(2 * t);
  return { x: 200 + Math.cos(t) * r * k * 1.1, y: 200 + Math.sin(t) * r * k * 0.88 };
}

function contour(r: number, phase: number, wob: number, steps = 90) {
  let d = "";
  for (let i = 0; i <= steps; i++) {
    const p = contourPoint(r, phase, wob, (i / steps) * Math.PI * 2);
    d += `${i ? "L" : "M"}${round(p.x)} ${round(p.y)}`;
  }
  return d + "Z";
}

const RINGS = Array.from({ length: 10 }, (_, i) => ({ r: 22 + i * 16.5, phase: i * 0.55, wob: 0.05 + i * 0.005 }));

/** Nodes sit on the contour lines; links join each node to its nearest neighbours. */
function neuralNodes() {
  const rand = seeded("neurorisk-field");
  const pts = Array.from({ length: 22 }, (_, i) => {
    const ring = RINGS[1 + Math.floor(rand() * (RINGS.length - 1))];
    const t = (i / 22) * Math.PI * 2 + rand() * 0.5;
    const p = contourPoint(ring.r, ring.phase, ring.wob, t);
    return { x: round(p.x), y: round(p.y), r: round(1.6 + rand() * 2.4) };
  });
  const links = new Set<string>();
  pts.forEach((p, i) => {
    pts
      .map((q, j) => ({ j, d: Math.hypot(p.x - q.x, p.y - q.y) }))
      .filter((o) => o.j !== i)
      .sort((a, b) => a.d - b.d)
      .slice(0, 2)
      .forEach(({ j }) => links.add(i < j ? `${i}-${j}` : `${j}-${i}`));
  });
  // a signal route sweeping across the field, ordered left to right
  const route = [...pts]
    .filter((_, i) => i % 3 === 0)
    .sort((a, b) => a.x - b.x)
    .filter((_, i, arr) => i % 2 === 0 || i === arr.length - 1);
  return { pts, links: [...links].map((k) => k.split("-").map(Number) as [number, number]), route };
}

export function NeuroGlyph({ className = "", animated = true }: { className?: string; animated?: boolean }) {
  const { pts, links, route } = neuralNodes();
  const path = route.map((p, i) => `${i ? "L" : "M"}${p.x} ${p.y}`).join("");
  const hub = route[Math.floor(route.length / 2)];

  return (
    <svg viewBox="0 0 400 400" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="nr-core" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#8a6cc0" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#5b2a86" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="nr-line" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#1fc8d9" />
          <stop offset="100%" stopColor="#b4a2e0" />
        </linearGradient>
      </defs>
      <circle cx="200" cy="200" r="170" fill="url(#nr-core)" />
      <g fill="none" stroke="#c3b4e6">
        {RINGS.map((ring, i) => (
          <path
            key={ring.r}
            d={contour(ring.r, ring.phase, ring.wob)}
            strokeOpacity={0.16 + (i % 3) * 0.08}
            strokeWidth={i % 3 === 2 ? 1.2 : 0.9}
          />
        ))}
      </g>
      {/* hemispheric fissure */}
      <path
        d="M200 34 C 188 110, 214 160, 197 214 S 207 318, 200 366"
        fill="none"
        stroke="#c3b4e6"
        strokeOpacity="0.4"
        strokeDasharray="3 5"
      />
      <g stroke="#d6caf2" strokeOpacity="0.32">
        {links.map(([a, b]) => (
          <line key={`${a}-${b}`} x1={pts[a].x} y1={pts[a].y} x2={pts[b].x} y2={pts[b].y} />
        ))}
      </g>
      <path d={path} fill="none" stroke="url(#nr-line)" strokeWidth="1.8" strokeLinejoin="round" />
      {animated && (
        <path
          d={path}
          pathLength={100}
          fill="none"
          stroke="#f1ebff"
          strokeWidth="2.8"
          strokeLinecap="round"
          className="anim-signal"
          style={{ ["--len" as string]: 106 }}
        />
      )}
      {pts.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={p.r} fill={i % 5 === 2 ? "#1fc3d4" : "#ece5ff"} fillOpacity={0.92} />
      ))}
      {route.map((p, i) => (
        <circle key={`r${i}`} cx={p.x} cy={p.y} r="4.2" fill="#0a1d2b" stroke="#ece5ff" strokeWidth="1.6" />
      ))}
      <circle
        cx={hub.x}
        cy={hub.y}
        r="12"
        fill="none"
        stroke="#ece5ff"
        strokeOpacity="0.6"
        className={animated ? "anim-pulse" : undefined}
      />
    </svg>
  );
}

/* --------------------------------------------------------------------------
   MediQuery — "Paths to care"
   One question branching into the three everyday outcomes named in the
   original MediQuery description. Cyan/teal end of the spectrum, on mint.
   -------------------------------------------------------------------------- */

export function MediGlyph({ className = "", animated = true }: { className?: string; animated?: boolean }) {
  const start = { x: 74, y: 200 };
  const ends = [
    { x: 330, y: 92, label: "REST AT HOME" },
    { x: 330, y: 200, label: "WALK-IN VISIT" },
    { x: 330, y: 308, label: "CALL YOUR DOCTOR" },
  ];
  const curve = (e: { x: number; y: number }) =>
    `M${start.x} ${start.y} C ${start.x + 120} ${start.y}, ${e.x - 140} ${e.y}, ${e.x} ${e.y}`;

  return (
    <svg viewBox="0 0 400 400" className={className} aria-hidden="true">
      {/* conversational arcs */}
      <g fill="none" stroke="#087f8c" strokeOpacity="0.16">
        {[60, 92, 124, 156].map((r) => (
          <path key={r} d={`M ${start.x} ${start.y - r} A ${r} ${r} 0 0 1 ${start.x} ${start.y + r}`} />
        ))}
      </g>
      {/* decision guides */}
      <g stroke="#0f2a3d" strokeOpacity="0.12" strokeDasharray="2 5">
        {ends.map((e) => (
          <line key={e.y} x1="200" y1={e.y} x2="380" y2={e.y} />
        ))}
        <line x1="200" y1="40" x2="200" y2="360" />
      </g>
      <g fill="none" strokeLinecap="round">
        {ends.map((e, i) => (
          <g key={e.label}>
            <path d={curve(e)} stroke="#087f8c" strokeOpacity="0.55" strokeWidth="1.6" />
            {animated && (
              <path
                d={curve(e)}
                pathLength={100}
                stroke="#1fc3d4"
                strokeWidth="3"
                className="anim-signal"
                style={{ ["--len" as string]: 106, animationDelay: `${i * 1.4}s` }}
              />
            )}
          </g>
        ))}
      </g>
      {ends.map((e) => (
        <g key={e.label}>
          <circle cx={e.x} cy={e.y} r="13" fill="#ffffff" stroke="#087f8c" strokeWidth="1.5" />
          <circle cx={e.x} cy={e.y} r="4.5" fill="#087f8c" />
          <text
            x={e.x}
            y={e.y + 32}
            textAnchor="middle"
            className="font-display"
            fontSize="10.5"
            letterSpacing="0.14em"
            fill="#0f2a3d"
            fillOpacity="0.7"
          >
            {e.label}
          </text>
        </g>
      ))}
      <circle
        cx={start.x}
        cy={start.y}
        r="30"
        fill="none"
        stroke="#087f8c"
        strokeOpacity="0.45"
        className={animated ? "anim-pulse" : undefined}
      />
      <circle cx={start.x} cy={start.y} r="26" fill="#0f2a3d" />
      <text
        x={start.x}
        y={start.y + 9}
        textAnchor="middle"
        className="font-display"
        fontSize="26"
        fontWeight="500"
        fill="#ddf3ed"
      >
        ?
      </text>
    </svg>
  );
}
