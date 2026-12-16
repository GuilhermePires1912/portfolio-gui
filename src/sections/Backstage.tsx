import { useEffect, useRef } from 'react';
import { useLang } from '../i18n';
import type { L } from '../content/types';
import './backstage.css';

type Shot = { img: string; alt: L } | { video: string; poster: string; alt: L };

type Group = { title: string; line: L; shots: Shot[] };

const img = (name: string, en: string, pt: string): Shot => ({ img: `/img/${name}-800.webp`, alt: { en, pt } });

const groups: Group[] = [
  {
    title: 'Vermelho Sangue',
    line: { en: 'Recording day with the cast.', pt: 'Dia de gravação com o elenco.' },
    shots: [
      {
        video: '/video/vs-bastidores.mp4',
        poster: '/video/vs-bastidores-poster.webp',
        alt: { en: 'On set, Vermelho Sangue', pt: 'No set de Vermelho Sangue' },
      },
      img('bs-vs-porta', 'Studio door wrapped with the series art', 'Porta do estúdio envelopada com a arte da série'),
      img('bs-vs-corredor', 'Studio corridor during the recording', 'Corredor do estúdio durante a gravação'),
      img('bs-vs-camarim', 'Dressing room 13', 'Camarim 13'),
      img('bs-vs-cabelinho', 'With MC Cabelinho', 'Com o MC Cabelinho'),
      img('bs-vs-equipe', 'The team after the recording', 'A equipe depois da gravação'),
    ],
  },
  {
    title: 'Jogada de Risco',
    line: {
      en: 'From the first teasers at CCXP 2025 to the campaign taking over the city.',
      pt: 'Dos primeiros teasers na CCXP 2025 à campanha tomando conta da cidade.',
    },
    shots: [
      img('bs-jdr-ooh', 'The OOH on a bus shelter', 'O OOH num abrigo de ônibus'),
      img('bs-jdr-ccxp', 'Panel at CCXP 2025', 'Painel na CCXP 2025'),
      img('bs-jdr-set', 'Content shoot with the cast', 'Gravação de conteúdo com o elenco'),
      img('bs-jdr-figurino', 'Wardrobe for the shoot', 'Figurino da gravação'),
      img('bs-jdr-banca', 'The O Globo cover at the newsstand', 'A capa do O Globo na banca'),
      img('bs-jdr-estreia', 'Launch event', 'Evento de lançamento'),
    ],
  },
  {
    title: 'El Turco',
    line: { en: 'Promo day with Can Yaman for the premiere.', pt: 'Promoday com o Can Yaman para a estreia.' },
    shots: [
      img('bs-turco-direcao', 'Directing the promo day', 'Dirigindo o promoday'),
      img('bs-turco-monitor', 'Interview on the monitor', 'Entrevista no monitor'),
      img('bs-turco-canyaman', 'Can Yaman on set', 'Can Yaman no set'),
    ],
  },
];

/** Muted loop that only plays while on screen, so it costs nothing off-screen. */
function Loop({ src, poster, label }: { src: string; poster: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), {
      threshold: 0.4,
    });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return <video ref={ref} src={src} poster={poster} muted loop playsInline preload="none" aria-label={label} />;
}

export function Backstage() {
  const { t } = useLang();
  return (
    <section id="backstage" className="band bs">
      <div className="wrap">
        <div className="sec-h">
          <h2>{t({ en: 'Behind the scenes', pt: 'Bastidores' })}</h2>
          <p>{t({ en: 'On set and on the street.', pt: 'No set e na rua.' })}</p>
        </div>
        {groups.map((g) => (
          <div className="bs-group" key={g.title}>
            <div className="bs-gh">
              <h3>{g.title}</h3>
              <p>{t(g.line)}</p>
            </div>
            <div className="bs-row">
              {g.shots.map((s) => (
                <figure key={'img' in s ? s.img : s.video}>
                  {'img' in s ? (
                    <img src={s.img} alt={t(s.alt)} loading="lazy" />
                  ) : (
                    <Loop src={s.video} poster={s.poster} label={t(s.alt)} />
                  )}
                  <figcaption>{t(s.alt)}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
