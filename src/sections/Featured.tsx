import { useEffect, useRef, useState } from 'react';
import { useLang } from '../i18n';
import type { L } from '../content/types';
import { KeyVisual } from '../components/site/KeyVisual';
import './featured.css';

/** The fronts every launch covers. Gui's role is stated once, in What I do. */
const fronts: { name: L; text: L }[] = [
  {
    name: { en: 'TV', pt: 'TV' },
    text: { en: 'Teaser, main spot (the trailer) and, sometimes, sustain pieces.', pt: 'Teaser, peça principal (o trailer) e, às vezes, sustentação.' },
  },
  {
    name: { en: 'Social', pt: 'Social' },
    text: {
      en: 'Campaign pieces aimed at each audience, plus individual teasers the cast posts in collab with Globoplay, to reach each actor’s own audience.',
      pt: 'Peças da campanha focadas em cada público, além de teasers individuais que o elenco posta em collab com o Globoplay, para alcançar o público de cada ator.',
    },
  },
  {
    name: { en: 'Paid media', pt: 'Mídia paga' },
    text: {
      en: 'Awareness, consideration and performance, in static and video: Meta, TikTok, Google and YouTube, Kwai, connected TVs, programmatic and Globo’s own formats.',
      pt: 'Awareness, consideração e performance, em estático e vídeo: Meta, TikTok, Google e YouTube, Kwai, smart TVs, programática e formatos da própria Globo.',
    },
  },
  {
    name: { en: 'CRM', pt: 'CRM' },
    text: {
      en: 'Email, push, Smart Intervention and premium highlight in the platform, for each audience: active, inactive, cart abandonment, former subscribers.',
      pt: 'E-mail, push, Smart Intervention e destaque premium na plataforma, para cada público: ativo, inativo, abandono de carrinho, ex-assinante.',
    },
  },
  {
    name: { en: 'OOH', pt: 'OOH' },
    text: {
      en: 'Bus shelters, street clocks, newsstands, metro, trains, airports, building façades, stadium screens and cinemas.',
      pt: 'Abrigos de ônibus, relógios de rua, bancas, metrô, trem, aeroportos, fachadas de prédios, telas de estádio e cinema.',
    },
  },
  {
    name: { en: 'Specials', pt: 'Especiais' },
    text: { en: 'Product placement, newspaper front pages and special pieces for Uber.', pt: 'Merchan, capa de jornal e peças especiais para a Uber.' },
  },
];

type Clip = { src: string; poster: string; label: L };

type Case = {
  id: string;
  title: string;
  /** Vertical KV in public/img (800 px). */
  kv: string;
  line: L;
  result?: L;
  /** The headline number on the card: a percentage over the goal, never the internal absolute numbers. */
  stat?: { value: L; goal?: L; unit: L };
  /** What went out on each front, counted from the delivery sheets. */
  delivered?: [front: L, what: L][];
  trailer?: Clip;
  teaser?: Clip;
  /** Official trailer on YouTube, when there is no file of our own. */
  youtube?: string;
  images?: { src: string; alt: L }[];
};

const F = {
  tv: { en: 'TV', pt: 'TV' },
  social: { en: 'Social', pt: 'Social' },
  paid: { en: 'Paid media', pt: 'Mídia paga' },
  crm: { en: 'CRM', pt: 'CRM' },
  ooh: { en: 'OOH', pt: 'OOH' },
  special: { en: 'Specials', pt: 'Especiais' },
} satisfies Record<string, L>;

const vid = (name: string, label: L): Clip => ({ src: `/video/${name}.mp4`, poster: `/video/${name}-poster.webp`, label });
const TRAILER: L = { en: 'Trailer', pt: 'Trailer' };
const TEASER: L = { en: 'Social teaser 9:16', pt: 'Teaser social 9:16' };

const cases: Case[] = [
  {
    id: 'veronika',
    title: 'Veronika com K',
    kv: '/img/veronika-poster-800.webp',
    line: { en: 'Launch built on emotion and urgency.', pt: 'Lançamento apoiado em emoção e urgência.' },
    stat: { value: { en: '+600%', pt: '+600%' }, goal: { en: 'above the goal', pt: 'acima da meta' }, unit: { en: 'New subscribers. The goal was doubled in less than a week after the premiere.', pt: 'Novos assinantes. A meta dobrou em menos de uma semana após a estreia.' } },
    result: {
      en: 'New subscribers 600% above the goal. The goal was doubled in less than a week after the premiere.',
      pt: 'Novos assinantes 600% acima da meta. A meta dobrou em menos de uma semana após a estreia.',
    },
    delivered: [
      [F.tv, { en: 'Teaser and trailer, 30 versions', pt: 'Teaser e trailer, 30 versões' }],
      [F.social, { en: '21 cast pieces in collab and 9 individual KVs', pt: '21 peças do elenco em collab e 9 KVs individuais' }],
      [F.paid, { en: '202 performance pieces, static and video', pt: '202 peças de performance, estáticas e em vídeo' }],
      [F.crm, { en: '24 emails, in-apps and Smart Interventions', pt: '24 e-mails, in-apps e Smart Interventions' }],
      [F.ooh, { en: '18 animated pieces on buildings, street clocks, bus shelters and newsstands', pt: '18 peças animadas em edifícios, relógios de rua, abrigos e bancas' }],
      [F.special, { en: 'O Globo front page and product placement', pt: 'Capa do O Globo e merchan' }],
    ],
    trailer: vid('veronika-trailer', TRAILER),
    teaser: vid('veronika-teaser-9x16', TEASER),
  },
  {
    id: 'jogada',
    title: 'Jogada de Risco',
    kv: '/img/jogada-kv-800.webp',
    line: { en: 'Launch campaign for the series.', pt: 'Campanha de lançamento da série.' },
    stat: { value: { en: '+83%', pt: '+83%' }, goal: { en: 'above the goal', pt: 'acima da meta' }, unit: { en: 'New users.', pt: 'Novos usuários.' } },
    result: {
      en: 'New users 83% above the goal.',
      pt: 'Novos usuários 83% acima da meta.',
    },
    delivered: [
      [F.tv, { en: 'Teasers and main spot, 90+ versions', pt: 'Teasers e peça principal, 90+ versões' }],
      [F.social, { en: '19 cast and guest pieces in collab', pt: '19 peças de elenco e convidados em collab' }],
      [F.paid, { en: '400+ pieces across awareness, consideration and performance, plus Spotify audio', pt: '400+ peças entre awareness, consideração e performance, mais áudio no Spotify' }],
      [F.crm, { en: '15 emails, in-apps and Smart Interventions', pt: '15 e-mails, in-apps e Smart Interventions' }],
      [F.ooh, { en: 'Bus shelters, stadium screens and cinemas', pt: 'Abrigos de ônibus, telões de estádio e cinemas' }],
      [F.special, { en: 'O Globo cover wrap, product placement and the first teasers at CCXP 2025', pt: 'Sobrecapa do O Globo, merchan e os primeiros teasers na CCXP 2025' }],
    ],
    trailer: vid('jogada-trailer', TRAILER),
    teaser: vid('jogada-teaser-9x16', TEASER),
    images: [
      { src: '/img/jogada-ooh-1600.webp', alt: { en: 'Jogada de Risco OOH', pt: 'OOH de Jogada de Risco' } },
      { src: '/img/jogada-capa-1600.webp', alt: { en: 'Jogada de Risco newspaper cover', pt: 'Capa de jornal de Jogada de Risco' } },
      { src: '/img/jogada-collabs-1600.webp', alt: { en: 'Individual pieces the cast posted in collab', pt: 'Peças individuais que o elenco postou em collab' } },
      { src: '/img/jogada-crm-1600.webp', alt: { en: 'CRM email for the premiere', pt: 'E-mail de CRM da estreia' } },
    ],
  },
  {
    id: 'arcanjo',
    title: 'Arcanjo Renegado',
    kv: '/img/arcanjo-kv-800.webp',
    line: { en: 'Launch campaign for the fifth season.', pt: 'Campanha de lançamento da quinta temporada.' },
    stat: { value: { en: '+77%', pt: '+77%' }, goal: { en: 'above the goal', pt: 'acima da meta' }, unit: { en: 'New users since the premiere on November 12.', pt: 'Novos usuários desde a estreia, em 12 de novembro.' } },
    result: {
      en: 'New users 77% above the goal since the premiere on November 12.',
      pt: 'Novos usuários 77% acima da meta desde a estreia, em 12 de novembro.',
    },
    delivered: [
      [F.tv, { en: 'Teaser, trailer and a crossover with Veronika, 32 versions', pt: 'Teaser, trailer e um crossover com Veronika, 32 versões' }],
      [F.social, { en: '25 cast pieces in collab and 25 individual KVs', pt: '25 peças do elenco em collab e 25 KVs individuais' }],
      [F.paid, { en: '232 pieces across awareness, consideration and performance', pt: '232 peças entre awareness, consideração e performance' }],
      [F.crm, { en: '30 emails, in-apps and Smart Interventions', pt: '30 e-mails, in-apps e Smart Interventions' }],
      [F.ooh, { en: '32 static and animated pieces in the metro, trains and airports', pt: '32 peças estáticas e animadas em metrô, trem e aeroporto' }],
      [F.special, { en: 'O Globo cover wrap, 6 Uber videos and product placement', pt: 'Sobrecapa do O Globo, 6 vídeos para a Uber e merchan' }],
    ],
    trailer: vid('arcanjo-trailer', TRAILER),
    teaser: vid('arcanjo-teaser-9x16', TEASER),
  },
  {
    id: 'os-outros',
    title: 'Os Outros',
    kv: '/img/osoutros-kv-800.webp',
    line: {
      en: 'Third season: trailers, social cuts and a special activation with former Big Brother Brasil contestants that reached 7M+ organic views.',
      pt: 'Terceira temporada: trailers, cortes para social e uma ação especial com ex-BBBs que passou de 7 milhões de views orgânicos.',
    },
    stat: { value: { en: '2 Golds', pt: '2 ouros' }, unit: { en: 'G.E.M.A. Awards Latin America', pt: 'G.E.M.A. Awards Latin America' } },
    result: { en: 'Two Golds at the G.E.M.A. Awards Latin America.', pt: 'Dois ouros no G.E.M.A. Awards Latin America.' },
    youtube: 'bfS1UtfC_Q0',
    images: [
      { src: '/img/osoutros-trio-03_120x68cm-1600.webp', alt: { en: 'Os Outros key visual', pt: 'KV de Os Outros' } },
      { src: '/img/osoutros-grupo-05_120x68cm-1600.webp', alt: { en: 'Os Outros key visual', pt: 'KV de Os Outros' } },
    ],
  },
];

function Video({ clip, wide }: { clip: Clip; wide?: boolean }) {
  // preload="none": nothing downloads until play is pressed; the file starts
  // playing while it loads (encoded with faststart).
  return (
    <video
      className={wide ? 'ft-v ft-v-wide' : 'ft-v ft-v-tall'}
      src={clip.src}
      poster={clip.poster}
      controls
      preload="none"
      playsInline
    />
  );
}

export function Featured() {
  const { t } = useLang();
  const [open, setOpen] = useState<Case | null>(null);
  const dlg = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = dlg.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <section id="work" className="band ft">
      <div className="wrap">
        <div className="sec-h">
          <h2>{t({ en: 'Featured campaigns', pt: 'Campanhas em destaque' })}</h2>
          <p>{t({ en: 'Launches I led for Globoplay originals.', pt: 'Lançamentos que liderei para originais do Globoplay.' })}</p>
        </div>
        <p className="ft-big">
          <b>100%</b>
          <span>{t({ en: 'of 2026 campaign goals hit', pt: 'das metas de campanha de 2026 batidas' })}</span>
        </p>

        <div className="ft-how">
          <dl className="ft-fronts">
            {fronts.map((f) => (
              <div key={f.name.en}>
                <dt>{t(f.name)}</dt>
                <dd>{t(f.text)}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="ft-grid">
          {cases.map((c) => (
            <button type="button" className="ft-card" key={c.id} onClick={() => setOpen(c)}>
              <KeyVisual title={c.title} src={c.kv} className="ft-kv" />
              <span className="ft-name">{c.title}</span>
              {c.stat ? (
                <>
                  <span className="ft-stat">
                    <b>{t(c.stat.value)}</b>
                    {c.stat.goal && <small>{t(c.stat.goal)}</small>}
                  </span>
                  <span className="ft-result">{t(c.stat.unit)}</span>
                </>
              ) : (
                <span className="ft-result">{t(c.result ?? c.line)}</span>
              )}
              <span className="ft-open">
                {c.trailer || c.youtube ? t({ en: 'Watch the work', pt: 'Ver as peças' }) : t({ en: 'See more', pt: 'Ver mais' })} ↗
              </span>
            </button>
          ))}
        </div>
      </div>

      <dialog ref={dlg} className="cp-dlg" onClose={() => setOpen(null)} onClick={(e) => e.target === dlg.current && setOpen(null)}>
        {open && (
          <article className="cp-detail">
            <header className="cp-dh">
              <div>
                <h3>{open.title}</h3>
                <p className="cp-kind">{t(open.line)}</p>
              </div>
              <button type="button" className="cp-close" onClick={() => setOpen(null)}>
                {t({ en: 'Close', pt: 'Fechar' })}
              </button>
            </header>
            {open.result && <p className="cp-text">{t(open.result)}</p>}
            {open.delivered && (
              <>
                <h4>{t({ en: 'Delivered', pt: 'Entregas' })}</h4>
                <dl className="ft-deliv">
                  {open.delivered.map(([front, what]) => (
                    <div key={front.en}>
                      <dt>{t(front)}</dt>
                      <dd>{t(what)}</dd>
                    </div>
                  ))}
                </dl>
              </>
            )}

            {(open.trailer || open.teaser) && (
              <div className="ft-media">
                {open.trailer && (
                  <figure>
                    <Video clip={open.trailer} wide />
                    <figcaption>{t(open.trailer.label)}</figcaption>
                  </figure>
                )}
                {open.teaser && (
                  <figure>
                    <Video clip={open.teaser} />
                    <figcaption>{t(open.teaser.label)}</figcaption>
                  </figure>
                )}
              </div>
            )}

            {open.youtube && (
              <>
                <h4>{t({ en: 'Trailer', pt: 'Trailer' })}</h4>
                <div className="cp-trailer">
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${open.youtube}`}
                    title={`${open.title} trailer`}
                    loading="lazy"
                    allow="encrypted-media; picture-in-picture; fullscreen"
                    allowFullScreen
                  />
                </div>
                <p className="cp-src">{t({ en: 'Official upload on YouTube, Globoplay', pt: 'Publicação oficial no YouTube, Globoplay' })}</p>
              </>
            )}

            {open.images && (
              <>
                <h4>{t({ en: 'Pieces', pt: 'Peças' })}</h4>
                <div className="cp-gallery">
                  {open.images.map((g) => (
                    <img key={g.src} src={g.src} alt={t(g.alt)} loading="lazy" />
                  ))}
                </div>
              </>
            )}
          </article>
        )}
      </dialog>
    </section>
  );
}
