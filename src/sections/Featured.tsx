import { useEffect, useRef, useState } from 'react';
import { useLang } from '../i18n';
import type { L } from '../content/types';
import { KeyVisual } from '../components/site/KeyVisual';
import './featured.css';

/** What every launch Gui runs includes, in his words. */
const role: L = {
  en: 'On every launch I lead the squad, set the communication strategy for each front and write the campaign concept and tagline.',
  pt: 'Em todo lançamento eu lidero o squad, defino a estratégia de comunicação de cada frente e escrevo o conceito e a tagline da campanha.',
};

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
    text: { en: 'Always split into awareness, consideration and performance.', pt: 'Sempre separada em awareness, consideração e performance.' },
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
    text: { en: 'Out-of-home in the city.', pt: 'Mídia exterior na cidade.' },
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
  notes?: L[];
  trailer?: Clip;
  teaser?: Clip;
  /** Official trailer on YouTube, when there is no file of our own. */
  youtube?: string;
  images?: { src: string; alt: L }[];
};

const vid = (name: string, label: L): Clip => ({ src: `/video/${name}.mp4`, poster: `/video/${name}-poster.webp`, label });
const TRAILER: L = { en: 'Trailer', pt: 'Trailer' };
const TEASER: L = { en: 'Social teaser 9:16', pt: 'Teaser social 9:16' };

const cases: Case[] = [
  {
    id: 'veronika',
    title: 'Veronika com K',
    kv: '/img/veronika-kv-800.webp',
    line: { en: 'Launch built on emotion and urgency.', pt: 'Lançamento apoiado em emoção e urgência.' },
    result: {
      en: '56,000+ new subscribers against a goal of 8,000. The goal was doubled in less than a week after the premiere.',
      pt: '56 mil+ novos assinantes para uma meta de 8 mil. A meta dobrou em menos de uma semana após a estreia.',
    },
    notes: [
      { en: 'The cast posting on their own profiles', pt: 'O elenco postando nos próprios perfis' },
      { en: 'Push on premiere day and performance media aimed at the target audience', pt: 'Push no dia da estreia e mídia de performance segmentada para o público-alvo' },
      { en: 'Front page of O Globo', pt: 'Capa do jornal O Globo' },
      { en: 'Collective and individual KVs', pt: 'KVs coletivos e individuais' },
    ],
    trailer: vid('veronika-trailer', TRAILER),
    teaser: vid('veronika-teaser-9x16', TEASER),
  },
  {
    id: 'jogada',
    title: 'Jogada de Risco',
    kv: '/img/jogada-kv-800.webp',
    line: { en: 'Launch campaign for the series.', pt: 'Campanha de lançamento da série.' },
    result: {
      en: 'More than twice the sales goal, with 46,000+ new users.',
      pt: 'Mais que o dobro da meta de vendas, com 46 mil+ novos usuários.',
    },
    trailer: vid('jogada-trailer', TRAILER),
    teaser: vid('jogada-teaser-9x16', TEASER),
    images: [
      { src: '/img/jogada-ooh-1600.webp', alt: { en: 'Jogada de Risco OOH', pt: 'OOH de Jogada de Risco' } },
      { src: '/img/jogada-capa-1600.webp', alt: { en: 'Jogada de Risco newspaper cover', pt: 'Capa de jornal de Jogada de Risco' } },
    ],
  },
  {
    id: 'arcanjo',
    title: 'Arcanjo Renegado',
    kv: '/img/arcanjo-kv-800.webp',
    line: { en: 'Launch campaign for the fifth season.', pt: 'Campanha de lançamento da quinta temporada.' },
    result: {
      en: '71,000+ new users since the premiere on November 12.',
      pt: '71 mil+ novos usuários desde a estreia, em 12 de novembro.',
    },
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

        <div className="ft-how">
          <p className="ft-role">{t(role)}</p>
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
              {c.result ? <span className="ft-result">{t(c.result)}</span> : <span className="ft-result">{t(c.line)}</span>}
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
            {open.notes && (
              <ul className="ft-notes">
                {open.notes.map((n) => (
                  <li key={n.en}>{t(n)}</li>
                ))}
              </ul>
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
