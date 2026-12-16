import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { useLang } from '../i18n';
import type { L } from '../content/types';

/**
 * Launch results read as a query on a launches table. Two views of the same
 * rows: total sign-ups, and sign-ups divided by the goal. Switching re-sorts
 * the rows, so the campaign that beat its goal by the widest margin climbs to
 * the top. The intro plays each time the row opens; the chart then flips to
 * the goal view once on its own, unless someone picked a view first.
 */

type Launch = { id: string; signups: number; goal: number; note: L };

const launches: Launch[] = [
  {
    id: 'arcanjo_renegado',
    signups: 71000,
    goal: 40000,
    note: { en: '-- fifth season, premiere Nov 12', pt: '-- quinta temporada, estreia em 12/11' },
  },
  {
    id: 'veronika_com_k',
    signups: 56000,
    goal: 8000,
    note: { en: '-- goal doubled in less than a week', pt: '-- meta dobrada em menos de uma semana' },
  },
  {
    id: 'jogada_de_risco',
    signups: 44000,
    goal: 24000,
    note: { en: '-- new series, premiere Jul 23', pt: '-- série nova, estreia em 23/07' },
  },
];

type Mode = 'total' | 'goal';

const ratio = (l: Launch) => l.signups / l.goal;
const maxTotal = Math.max(...launches.map((l) => l.signups));
const maxRatio = Math.max(...launches.map(ratio));

const order: Record<Mode, string[]> = {
  total: [...launches].sort((a, b) => b.signups - a.signups).map((l) => l.id),
  goal: [...launches].sort((a, b) => ratio(b) - ratio(a)).map((l) => l.id),
};

const sortLine: Record<Mode, string> = {
  total: '   -# ORDER BY signups DESC;',
  goal: '   -# ORDER BY signups / goal DESC;',
};

const INTRO_MS = 1700;
const AUTO_FLIP_MS = 4200;
const ease = (p: number) => 1 - Math.pow(1 - p, 3);

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const noHover = () => window.matchMedia('(max-width: 860px), (pointer: coarse)').matches;

/** 0 → 1 over `ms`, restarting whenever `key` changes while active. */
function useProgress(active: boolean, key: string, delay: number, ms = 900) {
  const [p, setP] = useState(0);
  useEffect(() => {
    if (!active) {
      setP(0);
      return;
    }
    if (reducedMotion()) {
      setP(1);
      return;
    }
    let raf = 0;
    const start = performance.now() + delay;
    const tick = (now: number) => {
      const x = Math.min(1, Math.max(0, (now - start) / ms));
      setP(ease(x));
      if (x < 1) raf = requestAnimationFrame(tick);
    };
    setP(0);
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, key, delay, ms]);
  return p;
}

export function GoalChart() {
  const { t } = useLang();
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(false);
  const [run, setRun] = useState(0);
  const [mode, setMode] = useState<Mode>('total');
  const picked = useRef(false);
  const [phase, setPhase] = useState<'intro' | 'live'>('intro');
  const [hover, setHover] = useState<string | null>(null);

  // Opens with the row on desktop, with the viewport on touch.
  useEffect(() => {
    const el = ref.current;
    const row = el?.closest('.wd-row');
    if (!el || !row) return;
    const open = () => {
      setActive((was) => {
        if (!was) setRun((r) => r + 1);
        return true;
      });
    };
    const close = () => {
      setActive(false);
      setMode('total');
      picked.current = false;
      setPhase('intro');
      setHover(null);
    };
    if (noHover()) {
      const io = new IntersectionObserver(([e]) => (e?.isIntersecting ? open() : close()), { threshold: 0.5 });
      io.observe(el);
      return () => io.disconnect();
    }
    const out = (e: Event) => {
      const next = (e as FocusEvent).relatedTarget as Node | null;
      if (!next || !row.contains(next)) close();
    };
    row.addEventListener('mouseenter', open);
    row.addEventListener('mouseleave', close);
    row.addEventListener('focusin', open);
    row.addEventListener('focusout', out);
    return () => {
      row.removeEventListener('mouseenter', open);
      row.removeEventListener('mouseleave', close);
      row.removeEventListener('focusin', open);
      row.removeEventListener('focusout', out);
    };
  }, []);

  // After the intro, switch to "live" timing, and flip to the goal view once.
  useEffect(() => {
    if (!active) return;
    const live = setTimeout(() => setPhase('live'), INTRO_MS + 600);
    const flip = setTimeout(() => {
      if (!picked.current) setMode('goal');
    }, AUTO_FLIP_MS);
    return () => {
      clearTimeout(live);
      clearTimeout(flip);
    };
  }, [active, run]);

  const pick = (m: Mode) => {
    picked.current = true;
    setPhase('live');
    setMode(m);
  };

  const p = useProgress(active, `${run}-${mode}`, phase === 'intro' ? INTRO_MS : 350);
  const rank = order[mode];
  const hovered = launches.find((l) => l.id === hover);

  const label =
    'Launch results. ' +
    launches
      .map((l) => `${l.id.replace(/_/g, ' ')}: ${l.signups.toLocaleString('en-US')}+ sign-ups against a goal of ${l.goal.toLocaleString('en-US')}, ${ratio(l).toFixed(1)} times the goal.`)
      .join(' ');

  return (
    <figure
      ref={ref}
      className={`wd-gc${active ? ' on' : ''}`}
      data-phase={phase}
      data-mode={mode}
      aria-label={label}
    >
      <div className="gc-bar">
        <span className="gc-file" aria-hidden="true">
          launches.sql
        </span>
        <div className="gc-tabs" role="group" aria-label={t({ en: 'Chart view', pt: 'Visão do gráfico' })}>
          <button type="button" aria-pressed={mode === 'total'} onClick={() => pick('total')}>
            {t({ en: 'sign-ups', pt: 'inscritos' })}
          </button>
          <button type="button" aria-pressed={mode === 'goal'} onClick={() => pick('goal')}>
            {t({ en: 'vs goal', pt: 'vs meta' })}
          </button>
        </div>
      </div>

      <div className="gc-q" aria-hidden="true" key={`q-${run}`}>
        <p className="ty t1" style={{ '--n': '36ch' } as CSSProperties}>
          <span className="p">crm=#</span> SELECT campaign, signups, goal
        </p>
        <p className="ty t2" style={{ '--n': '19ch' } as CSSProperties}>
          <span className="p">{'   -#'}</span> FROM launches
        </p>
        <p
          className={`ty t3${phase === 'live' ? ' re' : ''}`}
          key={mode}
          style={{ '--n': `${sortLine[mode].length}ch` } as CSSProperties}
        >
          <span className="p">{'   -#'}</span>
          {sortLine[mode].slice(5)}
        </p>
      </div>

      <div className="gc-rows" aria-hidden="true" style={{ '--rows': launches.length } as CSSProperties}>
        {launches.map((l) => {
          const i = rank.indexOf(l.id);
          const r = ratio(l);
          const w = mode === 'total' ? l.signups / maxTotal : r / maxRatio;
          const g = mode === 'total' ? l.goal / maxTotal : 1 / maxRatio;
          const value =
            mode === 'total'
              ? `${(Math.round((l.signups * p) / 1000) * 1000).toLocaleString('en-US')}+`
              : `${(r * p).toFixed(1)}×`;
          const sub = mode === 'total' ? `/ ${l.goal / 1000}k` : t({ en: 'of goal', pt: 'da meta' });
          return (
            <div
              className={`gc-r${hover && hover !== l.id ? ' dim' : ''}`}
              key={l.id}
              style={{ '--i': i, '--w': w, '--g': g } as CSSProperties}
              onMouseEnter={() => setHover(l.id)}
              onMouseLeave={() => setHover(null)}
            >
              <span className="n">{l.id}</span>
              <span className="v">
                <b>{value}</b> <small>{sub}</small>
              </span>
              <i className="track">
                <span className="fill" />
                <span className="base" />
                <span className="tick" />
              </i>
            </div>
          );
        })}
      </div>

      <p className="gc-foot" aria-hidden="true">
        {hovered ? t(hovered.note) : `(${launches.length} rows)`}
      </p>
    </figure>
  );
}
