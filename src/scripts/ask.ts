// The request line: reads a plain sentence into a flight strip, and hands the details to /enquire/.
import { routes } from '../data/site';
import { calm, $, $$ } from './site';

type Place = { k: string; code: string; name: string; block?: string; category?: string; home?: boolean };
const places: Place[] = [
  ...routes.map((r) => ({ k: r.to.city.toLowerCase(), code: r.to.code, name: r.to.city, block: r.block.replace(/ (west|east)bound/, ''), category: r.category })),
  { k: 'london', code: 'EGLF', name: 'Farnborough', home: true }, { k: 'farnborough', code: 'EGLF', name: 'Farnborough', home: true },
  { k: 'biggin', code: 'EGKB', name: 'Biggin Hill', home: true }, { k: 'luton', code: 'EGGW', name: 'Luton', home: true },
  { k: 'stansted', code: 'EGSS', name: 'Stansted', home: true }, { k: 'northolt', code: 'EGWU', name: 'Northolt', home: true },
  { k: 'monaco', code: 'LFMN', name: 'Nice', block: 'c. 2h', category: 'Light or midsize jet' }, { k: 'cannes', code: 'LFMD', name: 'Cannes' },
  { k: 'zurich', code: 'LSZH', name: 'Zurich' }, { k: 'rome', code: 'LIRA', name: 'Rome' }, { k: 'madrid', code: 'LEMD', name: 'Madrid' },
  { k: 'malaga', code: 'LEMG', name: 'Malaga' }, { k: 'palma', code: 'LEPA', name: 'Palma' }, { k: 'edinburgh', code: 'EGPH', name: 'Edinburgh' },
  { k: 'manila', code: 'RPLL', name: 'Manila' }, { k: 'tokyo', code: 'RJTT', name: 'Tokyo' }, { k: 'shanghai', code: 'ZSSS', name: 'Shanghai' },
  { k: 'los angeles', code: 'KVNY', name: 'Los Angeles' }, { k: 'miami', code: 'KOPF', name: 'Miami' },
];
const NUM: Record<string, number> = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12 };
const DAYS = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'], MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
const fmt = (d: Date) => d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }).replace(',', '');

function when(s: string): string | null {
  const now = new Date(); let d: Date | null = null, m: RegExpMatchArray | null;
  if (/\b(today|tonight)\b/.test(s)) d = now;
  else if (/\btomorrow\b/.test(s)) d = new Date(now.getTime() + 864e5);
  else if ((m = s.match(/\b(\d{1,2})(?:st|nd|rd|th)?\s+(?:of\s+)?(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)/)) || (m = s.match(/\b(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\s+(\d{1,2})\b/))) {
    const dayN = +(isNaN(+m[1]) ? m[2] : m[1]), mon = MONTHS.indexOf(isNaN(+m[1]) ? m[1] : m[2]);
    d = new Date(now.getFullYear(), mon, dayN); if (d.getTime() < now.getTime() - 864e5) d.setFullYear(d.getFullYear() + 1);
  } else if ((m = s.match(/\b(next\s+)?(mon|tue|wed|thu|fri|sat|sun)[a-z]*\b/))) {
    // "Friday" is the coming one; "next Friday" is the one in the week after this.
    let ahead = (DAYS.indexOf(m[2]) - now.getDay() + 7) % 7 || 7;
    if (m[1] && ahead < 7 - ((now.getDay() + 6) % 7)) ahead += 7;
    d = new Date(now.getTime() + ahead * 864e5);
  } else if ((m = s.match(/\bthe\s+(\d{1,2})(?:st|nd|rd|th)\b/))) {
    d = new Date(now.getFullYear(), now.getMonth(), +m[1]); if (d < now) d.setMonth(d.getMonth() + 1);
  } else if (/\bnext week\b/.test(s)) return 'Next week';
  if (!d) return null;
  const part = /\bmorning\b/.test(s) ? ', morning' : /\bafternoon\b/.test(s) ? ', afternoon' : /\b(evening|tonight)\b/.test(s) ? ', evening' : '';
  return fmt(d) + part;
}

export function read(text: string) {
  const s = ' ' + text.toLowerCase().replace(/[.,;]/g, ' ') + ' ';
  const found = places.map((p) => ({ p, i: s.indexOf(' ' + p.k) })).filter((f) => f.i >= 0).sort((a, b) => a.i - b.i);
  let from: Place | undefined, to: Place | undefined;
  const after = (f: { i: number }, w: string) => s.slice(Math.max(0, f.i - w.length - 1), f.i + 1).trim() === w;
  for (const f of found) { if (after(f, 'from') && !from) from = f.p; else if (after(f, 'to') && !to) to = f.p; }
  for (const f of found) { if (f.p === from || f.p === to) continue; if (!to && !f.p.home) to = f.p; else if (!from) from = f.p; else if (!to) to = f.p; }
  from ??= places.find((p) => p.k === 'london')!;
  const [out, back] = s.split(/\b(?:back|return\w*|home)\b/);
  const d1 = when(out), d2 = back ? when(back) : null;
  let pax: number | null = null, m: RegExpMatchArray | null;
  const N = '(\\d{1,2}|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)';
  if ((m = s.match(new RegExp(`\\b${N}\\s+(?:of us|guests?|people|passengers?|adults?|pax|seats?)\\b`))) || (m = s.match(new RegExp(`\\bfor\\s+${N}\\b`)))) pax = NUM[m[1]] ?? +m[1];
  else if (/\b(just me|myself|solo|alone)\b/.test(s)) pax = 1;
  else if (/\b(couple|my wife and i|my husband and i|both of us)\b/.test(s)) pax = 2;
  const known = from.home && to?.block;
  return {
    route: to ? `${from.code} to ${to.code}` : null,
    date: d1 ? d1 + (d2 ? ` · back ${d2}` : '') : null,
    pax: pax ? `${pax} ${pax === 1 ? 'guest' : 'guests'}` : null,
    cat: known ? to!.category! : null, block: known ? to!.block! : null,
    q: { from: from.home && from.k === 'london' ? 'London' : from.name, to: to?.name ?? '', date: d1 ?? '', return: d2 ?? '', pax: pax ? String(pax) : '' },
  };
}

$$<HTMLFormElement>('form[data-ask]').forEach((form) => {
  const input = $<HTMLInputElement>('input', form), cells = $$<HTMLElement>('.cell__v', form);
  const EX: string[] = JSON.parse(form.dataset.ask!);
  let demo = 'demo' in form.dataset, last: Record<string, string> = {};
  const paint = (text: string) => {
    const r = read(text) as Record<string, any>;
    cells.forEach((c) => {
      const k = c.dataset.k!, v = r[k] ?? 'To confirm';
      if (last[k] === v) return; last[k] = v;
      c.classList.add('is-flip');
      setTimeout(() => { c.textContent = v; c.classList.toggle('is-tbc', !r[k]); c.classList.remove('is-flip'); }, calm ? 0 : 180);
    });
  };
  paint(EX[0]);
  if (demo && !calm) {
    let ex = 0, n = 0, dir = 1, hold = 0;
    const tick = () => {
      if (!demo) return;
      if (hold > 0) hold--;
      else {
        n += dir; input.value = EX[ex].slice(0, n); paint(input.value || EX[ex]);
        if (dir === 1 && n >= EX[ex].length) { dir = -1; hold = 46; }
        else if (dir === -1 && n <= 0) { dir = 1; ex = (ex + 1) % EX.length; hold = 8; }
      }
      setTimeout(tick, dir === 1 ? 52 + Math.random() * 46 : 16);
    };
    setTimeout(tick, 2200);
  }
  input.addEventListener('focus', () => { if (demo) { demo = false; input.value = ''; paint(EX[0]); } });
  input.addEventListener('input', () => { demo = false; paint(input.value || EX[0]); });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = demo || !input.value.trim() ? (form.dataset.fallback ?? '') : input.value;
    const u = new URLSearchParams();
    if (text) Object.entries(read(text).q).forEach(([k, v]) => v && u.set(k, v));
    location.href = '/enquire/' + (u.toString() ? '?' + u : '');
  });
});
