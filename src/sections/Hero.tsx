import { useEffect, useRef } from 'react';
import { useLang } from '../i18n';
import { Inspect } from '../lens/Lens';
import './hero.css';

type Pt = { hx: number; hy: number; x: number; y: number; vx: number; vy: number };

/**
 * The name is drawn twice: as real text (transparent, for layout, search and
 * screen readers) and as a field of points on a canvas sampled from that text.
 * Points assemble on load and scatter away from the cursor.
 */
export function Hero() {
  const { t } = useLang();
  const heroRef = useRef<HTMLElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const cvRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const hero = heroRef.current!;
    const name = nameRef.current!;
    const cv = cvRef.current!;
    const cx = cv.getContext('2d')!;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const root = document.documentElement;

    let W = 0;
    let H = 0;
    let step = 5;
    let pts: Pt[] = [];
    let mx = -9999;
    let my = -9999;
    let visible = true;
    let raf = 0;
    let col = { ink: '#000', acc: '#00f' };

    const readColors = () => {
      const s = getComputedStyle(root);
      col = { ink: s.getPropertyValue('--ink').trim(), acc: s.getPropertyValue('--acc').trim() };
    };

    const draw = () => {
      cx.clearRect(0, 0, W, H);
      const r = hero.getBoundingClientRect();
      const hx = mx - r.left;
      const hy = my - r.top;
      const R = Math.max(80, step * 22);
      const sz = step * 0.7;
      const moving: Pt[] = [];
      cx.fillStyle = col.ink;
      for (const p of pts) {
        if (!still) {
          p.vx += (p.hx - p.x) * 0.07;
          p.vy += (p.hy - p.y) * 0.07;
          const ex = p.x - hx;
          const ey = p.y - hy;
          const d2 = ex * ex + ey * ey;
          if (d2 < R * R) {
            const dist = Math.sqrt(d2) || 1;
            const f = (1 - dist / R) * 5.5;
            p.vx += (ex / dist) * f;
            p.vy += (ey / dist) * f;
          }
          p.vx *= 0.8;
          p.vy *= 0.8;
          p.x += p.vx;
          p.y += p.vy;
        }
        if (Math.abs(p.x - p.hx) + Math.abs(p.y - p.hy) > step * 0.8) moving.push(p);
        else cx.fillRect(p.x, p.y, sz, sz);
      }
      cx.fillStyle = col.acc;
      for (const p of moving) cx.fillRect(p.x, p.y, sz, sz);
    };

    const build = () => {
      const r = hero.getBoundingClientRect();
      const dpr = Math.min(devicePixelRatio || 1, 2);
      W = r.width;
      H = r.height;
      cv.width = W * dpr;
      cv.height = H * dpr;
      cx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const fs = parseFloat(getComputedStyle(name).fontSize);
      step = Math.max(3, Math.round(fs / 32));
      const o = document.createElement('canvas');
      o.width = Math.ceil(W);
      o.height = Math.ceil(H);
      const c = o.getContext('2d')!;
      c.font = `400 ${fs}px Michroma`;
      c.textBaseline = 'middle';
      c.lineWidth = fs * 0.05;
      name.querySelectorAll('span').forEach((sp) => {
        const b = sp.getBoundingClientRect();
        const x = b.left - r.left;
        const y = b.top - r.top + b.height / 2;
        c.fillText(sp.textContent || '', x, y);
        c.strokeText(sp.textContent || '', x, y);
      });
      const d = c.getImageData(0, 0, o.width, o.height).data;
      const old = pts;
      const next: Pt[] = [];
      for (let y = 0; y < o.height; y += step)
        for (let x = 0; x < o.width; x += step) {
          if (d[(y * o.width + x) * 4 + 3] < 128) continue;
          const p = old[next.length];
          const sx = p ? p.x : still ? x : x + (Math.random() - 0.5) * W * 0.6;
          const sy = p ? p.y : still ? y : y + (Math.random() - 0.5) * H * 0.9;
          next.push({ hx: x, hy: y, x: sx, y: sy, vx: 0, vy: 0 });
        }
      pts = next;
      if (still) draw();
    };

    const loop = () => {
      if (visible) draw();
      raf = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
    };
    const onLeave = () => {
      mx = my = -9999;
    };

    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    const ro = new ResizeObserver(() => build());
    const themeObs = new MutationObserver(() => {
      readColors();
      if (still) draw();
    });

    let alive = true;
    readColors();
    document.fonts.ready.then(() => {
      if (!alive) return;
      build();
      ro.observe(hero);
      io.observe(hero);
      themeObs.observe(root, { attributes: true, attributeFilter: ['data-theme'] });
      if (!still) {
        hero.addEventListener('pointermove', onMove);
        hero.addEventListener('pointerleave', onLeave);
        raf = requestAnimationFrame(loop);
      }
    });

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      themeObs.disconnect();
      hero.removeEventListener('pointermove', onMove);
      hero.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <section className="hero" ref={heroRef} id="hero">
      <canvas className="hero-fx" ref={cvRef} aria-hidden="true" />
      <div className="hero-top">
        <span>Rio de Janeiro, Brazil</span>
        <span>{t({ en: 'Open to remote work', pt: 'Aberto a trabalho remoto' })}</span>
      </div>
      <Inspect className="hero-mid" code={'<h1>GUILHERME\nPIRES</h1>'} fit>
        <h1 className="hero-name" ref={nameRef}>
          <span>GUILHERME</span>
          <span>PIRES</span>
        </h1>
      </Inspect>
      <div className="hero-bot">
        <p className="hero-role">
          {t({
            en: 'Marketing strategist and full-stack developer.',
            pt: 'Estrategista de marketing e desenvolvedor full-stack.',
          })}
        </p>
        <p className="hero-intro">
          {t({ en: 'I bring strategy, creative, data and code together: ', pt: 'Junto estratégia, criação, dados e código: ' })}
          <b>
            {t({
              en: "I shape the campaign, lead the team, read the numbers and, when it's needed, build the tool.",
              pt: 'penso a campanha, lidero o time, leio os números e, quando precisa, construo a ferramenta.',
            })}
          </b>
        </p>
        <p className="hero-hint">
          {t({ en: 'Hover the name to see its code.', pt: 'Passe o cursor no nome para ver o código.' })}
        </p>
      </div>
    </section>
  );
}
