// Site-wide behaviour: nav, menu, scroll reveals, parallax, live clocks. Page-specific pieces live with their page.
export const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const $ = <T extends Element>(s: string, r: ParentNode = document) => r.querySelector(s) as T;
export const $$ = <T extends Element>(s: string, r: ParentNode = document) => Array.from(r.querySelectorAll(s)) as T[];
export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const span = (v: number, a: number, b: number) => clamp((v - a) / (b - a));
export const ease = (t: number) => t * t * (3 - 2 * t);
export const hm = (d: Date, tz: string, sec = false) => d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', ...(sec ? { second: '2-digit' } : {}), timeZone: tz });

/* nav: solid once the page moves, steps aside on the way down, returns on the way up */
const nav = $<HTMLElement>('#nav'), dock = $<HTMLElement>('.dock');
let lastY = scrollY;
const later = document.querySelector<HTMLElement>('[data-dock-later]');
function onScroll() {
  const y = scrollY, down = y > lastY + 4, up = y < lastY - 4;
  nav?.classList.toggle('is-solid', y > 24);
  if (y < innerHeight * 0.6 || up) { nav?.classList.remove('is-away'); dock?.classList.remove('is-away'); }
  else if (down && !document.documentElement.classList.contains('menu-open')) { nav?.classList.add('is-away'); dock?.classList.add('is-away'); }
  // a hero that already holds the enquiry keeps the contact bar out of its way until it has scrolled past
  if (later && later.getBoundingClientRect().bottom > innerHeight * 0.5) dock?.classList.add('is-away');
  if (down || up) lastY = y;
}
addEventListener('scroll', onScroll, { passive: true }); onScroll();
const menu = $<HTMLButtonElement>('.nav__menu');
menu?.addEventListener('click', () => {
  const open = document.documentElement.classList.toggle('menu-open');
  menu.setAttribute('aria-expanded', String(open)); document.body.style.overflow = open ? 'hidden' : '';
});

/* headings rise line by line out of a mask */
$$<HTMLElement>('.h-xl,.h-p,.h-l').forEach((h) => {
  if (h.closest('[data-norv]') || h.dataset.rv === 'off') return;
  h.innerHTML = h.innerHTML.split(/<br\s*\/?>/i).map((p, i) => `<span class="ln"><span class="ln__i" style="transition-delay:calc(var(--d,0s) + ${i * 0.09}s)">${p.trim()}</span></span>`).join('');
  h.classList.add('rvl');
});
/* text and controls fade up, staggered among siblings; images wipe open; rules draw */
const FADE = '.lede,.body,.small,.note,.link,.btn,.item,.point,.tier,.row,.faq details,.spec,.steps li,.field,.ask,.cap__t>*,.acts,.portrait,.strip,.chips,.opts,.h-m,.h-s,.jl a,.rvx';
const skip = (el: Element) => !!el.closest('[data-norv],.nav,.sheet,.foot,.dock');
$$<HTMLElement>(FADE).forEach((el) => {
  if (skip(el) || el.parentElement?.closest(FADE)) return;
  el.classList.add('rv');
});
$$<HTMLElement>('.rv').forEach((el) => {
  const sibs = Array.from(el.parentElement!.children).filter((c) => c.classList.contains('rv'));
  el.style.setProperty('--d', `${Math.min(sibs.indexOf(el), 8) * 0.07}s`);
});
$$<HTMLElement>('.fig').forEach((el) => { if (!skip(el)) el.classList.add('rvi'); });
$$<HTMLElement>('.plate').forEach((el) => { if (!skip(el)) el.classList.add('rvc'); });
$$<HTMLElement>('.list,.tiers,.faq,.rows').forEach((el) => { if (!skip(el)) el.classList.add('rvr'); });
const io = new IntersectionObserver((es) => es.forEach((e) => {
  if (!e.isIntersecting) return;
  const el = e.target as HTMLElement; el.classList.add('is-in'); io.unobserve(el);
  // once a fade has finished, hand the element back to its own hover transitions
  if (el.classList.contains('rv')) setTimeout(() => el.classList.remove('rv', 'is-in'), 2600);
  if (el.classList.contains('rvi')) setTimeout(() => el.classList.remove('rvi', 'is-in'), 3200);
}), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
$$('.rv,.rvl,.rvi,.rvc,.rvr').forEach((el) => io.observe(el));

/* plates drift against the scroll */
const plates = $$<HTMLElement>('.plate img');
function drift() {
  const vh = innerHeight;
  plates.forEach((im) => { const b = im.parentElement!.getBoundingClientRect(); if (b.bottom > 0 && b.top < vh) im.style.transform = `translateY(${clamp((vh - b.top) / (vh + b.height)) * -16}%)`; });
}
if (plates.length && !calm) { addEventListener('scroll', () => requestAnimationFrame(drift), { passive: true }); drift(); }

/* live clocks: <span data-clock="Europe/London" data-sec> */
const clocks = $$<HTMLElement>('[data-clock]');
if (clocks.length) {
  const paint = () => { const now = new Date(); clocks.forEach((c) => (c.textContent = hm(now, c.dataset.clock!, 'sec' in c.dataset))); };
  paint(); setInterval(paint, clocks.some((c) => 'sec' in c.dataset) ? 1000 : 20000);
}
