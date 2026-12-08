/** Small deterministic PRNG so generated graphics render identically on every build. */
export function seeded(seed: number | string) {
  let s =
    typeof seed === "number"
      ? seed
      : [...seed].reduce((acc, ch) => Math.imul(acc ^ ch.charCodeAt(0), 2654435761) >>> 0, 1779033703);
  return () => {
    s |= 0;
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const round = (n: number, p = 1) => Math.round(n * 10 ** p) / 10 ** p;
