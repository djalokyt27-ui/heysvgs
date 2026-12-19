// Reusable geometric shapes used across generators.
import { n } from './core.mjs';

/** 5-point star centred at cx,cy. */
export function star5(cx, cy, R, r = R * 0.45, rot = -90) {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const rad = (i % 2 === 0 ? R : r) * 1;
    const a = ((rot + i * 36) * Math.PI) / 180;
    pts.push(`${n(cx + Math.cos(a) * rad)} ${n(cy + Math.sin(a) * rad)}`);
  }
  return `M${pts.join(' L')} Z`;
}

/** 4-point sparkle with concave sides. */
export function sparkle(cx, cy, r, waist = r * 0.22) {
  return (
    `M${n(cx)} ${n(cy - r)} Q${n(cx + waist)} ${n(cy - waist)} ${n(cx + r)} ${n(cy)} ` +
    `Q${n(cx + waist)} ${n(cy + waist)} ${n(cx)} ${n(cy + r)} ` +
    `Q${n(cx - waist)} ${n(cy + waist)} ${n(cx - r)} ${n(cy)} ` +
    `Q${n(cx - waist)} ${n(cy - waist)} ${n(cx)} ${n(cy - r)} Z`
  );
}

/** Heart, roughly 2s wide and 2s tall, centred near (cx, cy). */
export function heart(cx, cy, s) {
  const p = (x, y) => `${n(cx + x * s)} ${n(cy + y * s)}`;
  return (
    `M${p(0, 0.9)} C${p(-1.25, 0.05)} ${p(-1.05, -0.95)} ${p(-0.42, -0.8)} C${p(-0.14, -0.74)} ${p(0, -0.5)} ${p(0, -0.32)} ` +
    `C${p(0, -0.5)} ${p(0.14, -0.74)} ${p(0.42, -0.8)} C${p(1.05, -0.95)} ${p(1.25, 0.05)} ${p(0, 0.9)} Z`
  );
}

/** Regular polygon points string. */
export function polyPoints(cx, cy, r, sides, rot = -90) {
  const pts = [];
  for (let i = 0; i < sides; i++) {
    const a = ((rot + (360 / sides) * i) * Math.PI) / 180;
    pts.push(`${n(cx + Math.cos(a) * r)},${n(cy + Math.sin(a) * r)}`);
  }
  return pts.join(' ');
}

/** Rounded rectangle path (useful for asymmetric rounded corners). */
export function roundRectPath(x, y, w, h, r) {
  const rr = Math.min(r, w / 2, h / 2);
  return (
    `M${x + rr} ${y} H${x + w - rr} A${rr} ${rr} 0 0 1 ${x + w} ${y + rr} V${y + h - rr} ` +
    `A${rr} ${rr} 0 0 1 ${x + w - rr} ${y + h} H${x + rr} A${rr} ${rr} 0 0 1 ${x} ${y + h - rr} ` +
    `V${y + rr} A${rr} ${rr} 0 0 1 ${x + rr} ${y} Z`
  );
}

/** Blob path around a centre with given radii array. */
export function blobPath(cx, cy, radii, tension = 0.5) {
  const N = radii.length;
  const pts = radii.map((r, i) => {
    const a = (i / N) * Math.PI * 2 - Math.PI / 2;
    return [cx + Math.cos(a) * r, cy + Math.sin(a) * r];
  });
  let d = `M${n((pts[N - 1][0] + pts[0][0]) / 2)} ${n((pts[N - 1][1] + pts[0][1]) / 2)} `;
  for (let i = 0; i < N; i++) {
    const p0 = pts[i];
    const p1 = pts[(i + 1) % N];
    const mid = [(p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2];
    const t = tension;
    const c1 = [n(p0[0] + (mid[0] - p0[0]) * (1 - t) + (p0[0] - pts[(i - 1 + N) % N][0]) * 0.0), n(p0[1])];
    // Simple quadratic through midpoints using each point as the control point.
    d += `Q${n(p0[0])} ${n(p0[1])} ${n(mid[0])} ${n(mid[1])} `;
    void c1;
  }
  return d + 'Z';
}
