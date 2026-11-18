// Build-time geography: great circles, two projections and coastlines. Nothing here ships to the browser.
import { feature } from 'topojson-client';
import land110 from 'world-atlas/land-110m.json';
import land50 from 'world-atlas/land-50m.json';

export type LL = { lat: number; lon: number };
export const EGLF: LL = { lat: 51.2758, lon: -0.7763 };
export const GEO: Record<string, LL & { tz: string }> = {
  'london-to-geneva': { lat: 46.24, lon: 6.11, tz: 'Europe/Zurich' },
  'london-to-nice': { lat: 43.66, lon: 7.21, tz: 'Europe/Paris' },
  'london-to-new-york': { lat: 40.85, lon: -74.06, tz: 'America/New_York' },
  'london-to-dubai': { lat: 25.25, lon: 55.36, tz: 'Asia/Dubai' },
  'london-to-hong-kong': { lat: 22.31, lon: 113.91, tz: 'Asia/Hong_Kong' },
  'london-to-singapore': { lat: 1.42, lon: 103.87, tz: 'Asia/Singapore' },
  'london-to-paris': { lat: 48.97, lon: 2.44, tz: 'Europe/Paris' },
  'london-to-ibiza': { lat: 38.87, lon: 1.37, tz: 'Europe/Madrid' },
  'london-to-mykonos': { lat: 37.44, lon: 25.35, tz: 'Europe/Athens' },
  'london-to-milan': { lat: 45.45, lon: 9.28, tz: 'Europe/Rome' },
};
const rad = (d: number) => (d * Math.PI) / 180, deg = (r: number) => (r * 180) / Math.PI;
const KM = 6371;

function rings(src: any): number[][][] {
  const f = feature(src, src.objects.land) as any;
  return (f.features ?? [f]).flatMap((x: any) => (x.geometry.type === 'Polygon' ? [x.geometry.coordinates[0]] : x.geometry.coordinates.map((c: any) => c[0])));
}
const R110 = rings(land110), R50 = rings(land50);

export const gcKm = (a: LL, b: LL) => {
  const [p1, l1, p2, l2] = [rad(a.lat), rad(a.lon), rad(b.lat), rad(b.lon)];
  return 2 * KM * Math.asin(Math.sqrt(Math.sin((p2 - p1) / 2) ** 2 + Math.cos(p1) * Math.cos(p2) * Math.sin((l2 - l1) / 2) ** 2));
};
export function gcPoints(a: LL, b: LL, n = 48): LL[] {
  const [p1, l1, p2, l2] = [rad(a.lat), rad(a.lon), rad(b.lat), rad(b.lon)];
  const d = gcKm(a, b) / KM, out: LL[] = [];
  for (let i = 0; i <= n; i++) {
    const f = i / n, A = Math.sin((1 - f) * d) / Math.sin(d), B = Math.sin(f * d) / Math.sin(d);
    const x = A * Math.cos(p1) * Math.cos(l1) + B * Math.cos(p2) * Math.cos(l2);
    const y = A * Math.cos(p1) * Math.sin(l1) + B * Math.cos(p2) * Math.sin(l2);
    const z = A * Math.sin(p1) + B * Math.sin(p2);
    out.push({ lat: deg(Math.atan2(z, Math.hypot(x, y))), lon: deg(Math.atan2(y, x)) });
  }
  return out;
}
const path = (pts: [number, number][], close = false) => 'M' + pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join('L') + (close ? 'Z' : '');

/* Plate carrée chart over a lon/lat window. `squash` narrows longitude to look right away from the equator. */
export function chart(box: { lon0: number; lon1: number; lat0: number; lat1: number }, W: number, H: number) {
  const x = (lon: number) => ((lon - box.lon0) / (box.lon1 - box.lon0)) * W;
  const y = (lat: number) => ((box.lat1 - lat) / (box.lat1 - box.lat0)) * H;
  const padLon = (box.lon1 - box.lon0) * 0.1, padLat = (box.lat1 - box.lat0) * 0.15;
  const detail = box.lon1 - box.lon0 < 70 ? R50 : R110;
  const land = detail
    .filter((r) => r.some(([lo, la]) => lo > box.lon0 - padLon && lo < box.lon1 + padLon && la > box.lat0 - padLat && la < box.lat1 + padLat))
    .map((r) => {
      // a ring that steps across the antimeridian would draw a band the width of the chart: start a new subpath instead
      let out = '', prev = r[0][0];
      r.forEach(([lo, la], i) => { const jump = Math.abs(lo - prev) > 180; out += `${i === 0 || jump ? 'M' : 'L'}${x(lo).toFixed(1)},${y(Math.max(-85, Math.min(la, 84))).toFixed(1)}`; prev = lo; });
      return out + 'Z';
    }).join('');
  return { W, H, x, y, land, track: (a: LL, b: LL) => path(gcPoints(a, b).map((p) => [x(p.lon), y(p.lat)] as [number, number])) };
}
/* A window fitted to one route, at the aspect ratio of the frame it will sit in. */
export function fit(a: LL, b: LL, W: number, H: number) {
  const pts = gcPoints(a, b);
  let lon0 = Math.min(...pts.map((p) => p.lon)), lon1 = Math.max(...pts.map((p) => p.lon)), lat0 = Math.min(...pts.map((p) => p.lat)), lat1 = Math.max(...pts.map((p) => p.lat));
  const mid = (lat0 + lat1) / 2, k = Math.cos(rad(mid));
  let w = Math.max((lon1 - lon0) * 1.5, 22), h = Math.max((lat1 - lat0) * 1.9, 10);
  if ((w * k) / h < W / H) w = (h * W) / H / k; else h = (w * k * H) / W;
  const cx = (lon0 + lon1) / 2, cy = Math.min(Math.max(mid, -80 + h / 2), 82 - h / 2);
  return chart({ lon0: cx - w / 2, lon1: cx + w / 2, lat0: cy - h / 2, lat1: cy + h / 2 }, W, H);
}
/* Azimuthal equidistant dial centred on a point: distance from the centre is true, so range rings are circles. */
export function dial(c: LL, kmMax: number, R: number) {
  const p0 = rad(c.lat), l0 = rad(c.lon);
  const xy = (q: LL): [number, number, number] => {
    const p = rad(q.lat), dl = rad(q.lon) - l0;
    const cosc = Math.sin(p0) * Math.sin(p) + Math.cos(p0) * Math.cos(p) * Math.cos(dl);
    const d = Math.acos(Math.max(-1, Math.min(1, cosc))) * KM;
    const az = Math.atan2(Math.sin(dl) * Math.cos(p), Math.cos(p0) * Math.sin(p) - Math.sin(p0) * Math.cos(p) * Math.cos(dl));
    const r = (d / kmMax) * R;
    return [r * Math.sin(az), -r * Math.cos(az), d];
  };
  const land = R110.map((ring) => ring.map(([lo, la]) => xy({ lat: la, lon: lo })))
    .filter((ring) => ring.some((p) => p[2] < kmMax * 1.02) && !ring.some((p) => p[2] > 17500))
    .map((ring) => path(ring.map(([x, y]) => [x, y] as [number, number]), true)).join('');
  return { xy, land, r: (km: number) => (km / kmMax) * R };
}
export const mins = (s: string) => { const m = s.match(/(\d+)h(?:\s*(\d+)m)?/); return m ? +m[1] * 60 + (+m[2] || 0) : 0; };
export const tidy = (s: string) => s.replace(/ (west|east)bound/, '');

// Crest bezel: the tick ring from the crest, redrawn so it can turn and scale.
export const ticks = Array.from({ length: 72 }, (_, i) => {
  const a = rad(i * 5), r1 = 462, r2 = i % 6 === 0 ? 438 : 450;
  return `M${(500 + r1 * Math.sin(a)).toFixed(1)} ${(500 - r1 * Math.cos(a)).toFixed(1)}L${(500 + r2 * Math.sin(a)).toFixed(1)} ${(500 - r2 * Math.cos(a)).toFixed(1)}`;
}).join('');
