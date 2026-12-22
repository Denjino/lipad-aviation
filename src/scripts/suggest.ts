// Suggestion lists for text boxes with role=combobox: filter as you type, arrows to move, Enter to choose.
// Free text is always accepted. The list is a <ul class="pl"> named by the box's aria-controls.
export function suggest(root: ParentNode) {
  root.querySelectorAll<HTMLInputElement>('input[role=combobox]').forEach((inp) => {
    const box = document.getElementById(inp.getAttribute('aria-controls')!)!;
    const opts = Array.from(box.querySelectorAll<HTMLElement>('.pl__o'));
    let at = -1;
    const shown = () => opts.filter((o) => !o.hidden);
    const mark = (i: number) => {
      const s = shown(); at = i;
      opts.forEach((o) => o.removeAttribute('aria-selected'));
      if (s[i]) { s[i].setAttribute('aria-selected', 'true'); s[i].scrollIntoView({ block: 'nearest' }); }
    };
    const open = (on: boolean) => { box.hidden = !on; inp.setAttribute('aria-expanded', String(on)); if (!on) mark(-1); };
    const filter = () => {
      const t = inp.value.trim().toLowerCase();
      opts.forEach((o) => (o.hidden = !!t && !o.dataset.v!.toLowerCase().includes(t)));
      box.querySelectorAll<HTMLElement>('.pl__g').forEach((g) => {
        let n = g.nextElementSibling as HTMLElement | null, any = false;
        while (n && !n.classList.contains('pl__g')) { if (!n.hidden) any = true; n = n.nextElementSibling as HTMLElement | null; }
        g.hidden = !any;
      });
      open(shown().length > 0); mark(-1);
    };
    const pick = (o: HTMLElement) => { inp.value = o.dataset.v!; open(false); };
    inp.addEventListener('focus', filter);
    inp.addEventListener('input', filter);
    inp.addEventListener('blur', () => setTimeout(() => open(false), 120));
    inp.addEventListener('keydown', (e) => {
      const s = shown();
      if (e.key === 'ArrowDown') { e.preventDefault(); if (box.hidden) filter(); else mark(Math.min(at + 1, s.length - 1)); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); mark(Math.max(at - 1, 0)); }
      else if (e.key === 'Enter' && !box.hidden && s[at]) { e.preventDefault(); pick(s[at]); }
      else if (e.key === 'Escape') open(false);
    });
    opts.forEach((o) => o.addEventListener('mousedown', (e) => { e.preventDefault(); pick(o); }));
  });
}
