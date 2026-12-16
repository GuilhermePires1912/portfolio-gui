import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import './lens.css';

/**
 * The x-ray lens. In a few chosen spots (wrapped in <Inspect>) the cursor
 * becomes a ball that shows the code around what is under it: each element's
 * box, tag, size and markup, drawn on a blueprint layer. Holding the click
 * opens the lens wider. "Source" in the header turns the whole page into code,
 * which is also how the effect shows on touch screens.
 *
 * The blueprint is one layer the size of the document, built from the live
 * DOM and clipped to a circle. Everywhere else the cursor stays normal.
 */
type LensCtx = { source: boolean; toggleSource: () => void };

const Ctx = createContext<LensCtx | null>(null);

const SPOT = '[data-inspect]';
/** What the full Source view draws. */
const PAGE = 'header, main > section, h1, h2, h3, h4, p, figure, img, video, li, dl, a.btn, button, [data-inspect]';
const R_SPOT = 70;
const R_HOLD = 230;

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

function tagOf(el: Element) {
  const cls = typeof el.className === 'string' && el.className ? '.' + el.className.split(' ')[0] : '';
  return el.tagName.toLowerCase() + cls;
}

function codeOf(el: HTMLElement) {
  if (el.dataset.code) return el.dataset.code;
  const t = el.tagName.toLowerCase();
  const cls = typeof el.className === 'string' && el.className ? ` class="${el.className.split(' ')[0]}"` : '';
  if (t === 'img') return `<img src="${(el as HTMLImageElement).src.split('/').pop()}"\n  alt="${(el as HTMLImageElement).alt}">`;
  let x = (el.innerText || '').trim().replace(/\s+/g, ' ');
  if (x.length > 120) x = x.slice(0, 120) + '…';
  return `<${t}${cls}>\n  ${x}\n</${t}>`;
}

function boxHTML(el: HTMLElement) {
  // A spot with a hand-written snippet is measured on its content, not its padding.
  const target = el.dataset.fit !== undefined && el.firstElementChild ? el.firstElementChild : el;
  const r = target.getBoundingClientRect();
  if (!r.width || !r.height) return '';
  const fs = parseFloat(getComputedStyle(target).fontSize) || 16;
  // A spot that wraps a whole block (not "fit") is labelled with its snippet
  // on one line, and its children show their own markup.
  const wraps = el.dataset.code !== undefined && el.dataset.fit === undefined;
  const label = wraps ? el.dataset.code!.replace(/\s+/g, ' ').replace(/\s*\/>$/, ' />') : tagOf(el);
  const code = wraps ? '' : codeOf(el);
  let f = Math.min(24, Math.max(11, fs * 0.82));
  let lh = f * 1.5;
  if (el.dataset.fit !== undefined) {
    // A hand-written snippet (like the name): size it to span the element.
    const lines = code.split('\n');
    const longest = Math.max(...lines.map((l) => l.length));
    f = Math.min(fs, r.width / (longest * 0.66));
    lh = Math.max(f * 1.3, r.height / lines.length);
  }
  return (
    `<div class="lx-bx" style="left:${r.left + scrollX}px;top:${r.top + scrollY}px;width:${r.width}px;height:${r.height}px">` +
    `<b>${esc(label)}</b><i>${Math.round(r.width)}×${Math.round(r.height)}</i>` +
    `<code style="font-size:${f}px;line-height:${lh}px">${esc(code)}</code></div>`
  );
}

export function LensProvider({ children }: { children: ReactNode }) {
  const [source, setSource] = useState(false);
  const layer = useRef<HTMLDivElement>(null);
  const chip = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const srcRef = useRef(source);
  srcRef.current = source;

  useEffect(() => {
    const xr = layer.current!;
    const fine = matchMedia('(pointer: fine)').matches;
    let mx = -9999;
    let my = -9999;
    let px = -9999;
    let py = -9999;
    let spot: HTMLElement | null = null;
    let raf = 0;
    let timer = 0;

    const build = () => {
      xr.style.height = '0px';
      const H = document.documentElement.scrollHeight;
      const sel = srcRef.current ? PAGE : `${SPOT}, ${SPOT} *`;
      const els = [...document.querySelectorAll<HTMLElement>(sel)].filter((e) => !e.closest('.lx-ui'));
      // Inside a spot, draw only elements that carry text or media, not every wrapper.
      const keep = els.filter((e) => {
        if (e.matches(SPOT)) return true;
        // A spot with its own snippet already shows its content as code.
        if (e.closest<HTMLElement>(SPOT)?.dataset.fit !== undefined) return false;
        return srcRef.current || e.matches('h1,h2,h3,h4,p,img,figure,li,a,span.k,pre');
      });
      xr.innerHTML = keep.map(boxHTML).join('');
      xr.style.height = H + 'px';
    };
    const rebuild = () => {
      clearTimeout(timer);
      timer = window.setTimeout(build, 120);
    };

    const setR = (r: string) => xr.style.setProperty('--r', r);

    const setSpot = (el: HTMLElement | null) => {
      if (el === spot) return;
      spot = el;
      setR(el ? `${R_SPOT}px` : '0px');
      document.body.classList.toggle('lx-on', !!el);
      document.body.classList.remove('lx-hold');
      if (!el && chip.current) chip.current.textContent = '';
    };

    /** Re-reads what is under the cursor; called on move and when the page scrolls under a still mouse. */
    const update = (target: Element | null) => {
      if (srcRef.current || !fine) return;
      const el = target?.closest<HTMLElement>(SPOT) ?? null;
      setSpot(el);
      const inner = target?.closest<HTMLElement>('h1,h2,h3,h4,p,img,figure,li,a,pre,' + SPOT);
      if (el && inner && chip.current) {
        const r = inner.getBoundingClientRect();
        chip.current.textContent = `${tagOf(inner)}  ${Math.round(r.width)}×${Math.round(r.height)}`;
      }
    };

    const onMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      update(e.target as Element | null);
    };
    // Scrolling moves the page, not the mouse, so no pointermove fires: check again.
    const onScroll = () => {
      if (mx < -999) return;
      update(document.elementFromPoint(mx, my));
    };
    // Leaving the window (or the tab losing focus) always switches the lens off.
    const off = () => setSpot(null);
    const onOut = (e: MouseEvent) => {
      if (!e.relatedTarget) off();
    };
    const onDown = () => {
      if (spot && !srcRef.current) {
        setR(`min(${R_HOLD}px, 30vw)`);
        document.body.classList.add('lx-hold');
      }
    };
    const onUp = () => {
      document.body.classList.remove('lx-hold');
      if (spot && !srcRef.current) setR(`${R_SPOT}px`);
    };

    const tick = () => {
      px = px < -999 ? mx : px + (mx - px) * 0.22;
      py = py < -999 ? my : py + (my - py) * 0.22;
      const full = srcRef.current;
      const X = full ? innerWidth / 2 : px;
      const Y = full ? innerHeight / 2 : py;
      xr.style.setProperty('--px', X + scrollX + 'px');
      xr.style.setProperty('--py', Y + scrollY + 'px');
      if (dot.current) dot.current.style.transform = `translate(${mx}px,${my}px)`;
      if (chip.current) chip.current.style.transform = `translate(${px + 18}px,${py + R_SPOT + 8}px)`;
      raf = requestAnimationFrame(tick);
    };

    const ro = new ResizeObserver(rebuild);
    const mo = new MutationObserver((list) => {
      if (list.some((m) => !xr.contains(m.target as Node) && !(m.target as Element).closest?.('.lx-ui'))) rebuild();
    });
    document.fonts.ready.then(build);
    ro.observe(document.body);
    const main = document.querySelector('main');
    if (main) mo.observe(main, { childList: true, subtree: true, characterData: true });
    addEventListener('pointermove', onMove, { passive: true });
    addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('mouseout', onOut);
    addEventListener('blur', off);
    addEventListener('pointerdown', onDown);
    addEventListener('pointerup', onUp);
    raf = requestAnimationFrame(tick);
    (xr as HTMLDivElement & { rebuild?: () => void }).rebuild = build;

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      ro.disconnect();
      mo.disconnect();
      removeEventListener('pointermove', onMove);
      removeEventListener('scroll', onScroll);
      document.removeEventListener('mouseout', onOut);
      removeEventListener('blur', off);
      removeEventListener('pointerdown', onDown);
      removeEventListener('pointerup', onUp);
    };
  }, []);

  // Source view: rebuild with every element, open the circle over the whole page.
  useEffect(() => {
    const xr = layer.current as (HTMLDivElement & { rebuild?: () => void }) | null;
    if (!xr) return;
    xr.rebuild?.();
    xr.style.setProperty('--r', source ? '250vmax' : '0px');
    document.body.classList.toggle('lx-source', source);
  }, [source]);

  return (
    <Ctx.Provider value={{ source, toggleSource: () => setSource((s) => !s) }}>
      {children}
      <div className="lx-layer lx-ui" ref={layer} aria-hidden="true" />
      <div className="lx-dot lx-ui" ref={dot} aria-hidden="true" />
      <div className="lx-chip lx-ui" ref={chip} aria-hidden="true" />
    </Ctx.Provider>
  );
}

export function useLens(): LensCtx {
  const v = useContext(Ctx);
  if (!v) throw new Error('useLens must be used inside <LensProvider>');
  return v;
}

type InspectProps = {
  children: ReactNode;
  /** The code shown inside the lens for this spot. Defaults to the element's own markup. */
  code?: string;
  className?: string;
  /** Draw the snippet over the whole spot, sized to span it (for a single big element, like the name). */
  fit?: boolean;
};

/** Marks one of the few spots where the cursor turns into the lens. */
export function Inspect({ children, code, className, fit }: InspectProps) {
  return (
    <div className={className} data-inspect="" data-code={code} data-fit={fit ? '' : undefined}>
      {children}
    </div>
  );
}
