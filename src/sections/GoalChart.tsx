import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { useLang } from '../i18n';
import type { L } from '../content/types';

/**
 * Launch results read as a query on a launches table, as a percentage of each
 * launch's goal. Only the percentage lives here, never the absolute results
 * or goals: the site's code is public, and those numbers are internal.
 * The intro replays each time the row opens on desktop.
 */

type Launch = { id: string; pct: number; note: L };

/** `pct`: results as a percentage of the goal, rounded down. */
const launches: Launch[] = [
  {
    id: 'veronika_com_k',
    pct: 700,
    note: { en: '-- goal doubled in less than a week', pt: '-- meta dobrada em menos de uma semana' },
  },
  {
    id: 'jogada_de_risco',
    pct: 183,
    note: { en: '-- new series, premiere Jul 23', pt: '-- série nova, estreia em 23/07' },
  },
  {
    id: 'arcanjo_renegado',
    pct: 177,
    note: { en: '-- fifth season, premiere Nov 12', pt: '-- quinta temporada, estreia em 12/11' },
  },
];

const maxPct = Math.max(...launches.map((l) => l.pct));
const rank = [...launches].sort((a, b) => b.pct - a.pct).map((l) => l.id);

const INTRO_MS = 1700;
const ease = (p: number) => 1 - Math.pow(1 - p, 3);

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const noHover = () => window.matchMedia('(max-width: 860px), (pointer: coarse)').matches;

/** 0 → 1 over `ms` after `delay`, restarting whenever `key` changes while active. */
function useProgress(active: boolean, key: number, delay: number, ms = 900) {
  const [p, setP] = useState(1);
  useEffect(() => {
    // Closed or never opened: show the final numbers.
    if (!active || reducedMotion()) {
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
  const [hover, setHover] = useState<string | null>(null);

  // Replays its intro when the row opens on desktop (hover or keyboard focus).
  // Touch screens keep the chart drawn and filled.
  useEffect(() => {
    const el = ref.current;
    const row = el?.closest('.wd-row');
    if (!el || !row || noHover()) return;
    const open = () => {
      setActive((was) => {
        if (!was) setRun((r) => r + 1);
        return true;
      });
    };
    const close = () => {
      setActive(false);
      setHover(null);
    };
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

  const p = useProgress(active, run, INTRO_MS);
  const hovered = launches.find((l) => l.id === hover);

  const label =
    t({ en: 'Launch results as a percentage of the goal. ', pt: 'Resultados dos lançamentos em porcentagem da meta. ' }) +
    launches.map((l) => `${l.id.replace(/_/g, ' ')}: ${l.pct}%.`).join(' ');

  return (
    <figure ref={ref} className={`wd-gc${active ? ' on' : ''}`} data-phase="intro" aria-label={label}>
      <div className="gc-bar">
        <span className="gc-file" aria-hidden="true">
          launches.sql
        </span>
        <span className="gc-key" aria-hidden="true">
          <i /> {t({ en: '100% = goal', pt: '100% = meta' })}
        </span>
      </div>

      <div className="gc-q" aria-hidden="true" key={`q-${run}`}>
        <p className="ty t1" style={{ '--n': '35ch' } as CSSProperties}>
          <span className="p">crm=#</span> SELECT campaign, pct_of_goal
        </p>
        <p className="ty t2" style={{ '--n': '28ch' } as CSSProperties}>
          <span className="p">{'   -#'}</span> FROM launches ORDER BY
        </p>
        <p className="ty t3" style={{ '--n': '24ch' } as CSSProperties}>
          <span className="p">{'   -#'}</span> pct_of_goal DESC;
        </p>
      </div>

      <div className="gc-rows" aria-hidden="true" style={{ '--rows': launches.length } as CSSProperties}>
        {launches.map((l) => (
          <div
            className={`gc-r${hover && hover !== l.id ? ' dim' : ''}`}
            key={l.id}
            style={{ '--i': rank.indexOf(l.id), '--w': l.pct / maxPct, '--g': 100 / maxPct } as CSSProperties}
            onMouseEnter={() => setHover(l.id)}
            onMouseLeave={() => setHover(null)}
          >
            <span className="n">{l.id}</span>
            <span className="v">
              <b>{Math.round(l.pct * p)}%</b> <small>{t({ en: 'of goal', pt: 'da meta' })}</small>
            </span>
            <i className="track">
              <span className="fill" />
              <span className="base" />
              <span className="tick" />
            </i>
          </div>
        ))}
      </div>

      <p className="gc-foot" aria-hidden="true">
        {hovered ? t(hovered.note) : `(${launches.length} rows)`}
      </p>
    </figure>
  );
}
