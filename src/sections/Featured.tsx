import { useLang } from '../i18n';
import type { L } from '../content/types';
import { KeyVisual } from '../components/site/KeyVisual';
import './featured.css';

type Case = {
  id: string;
  title: string;
  /** Path in public/img. Without one, a typographic placeholder stands in until the KV arrives. */
  kv?: string;
  role?: L;
  text: L;
  delivered?: L[];
  result?: L;
  /** Official trailer on YouTube (video id). */
  trailer?: string;
};

const cases: Case[] = [
  {
    id: 'veronika',
    title: 'Veronika com K',
    role: { en: 'Concept, tagline and overall strategy', pt: 'Conceito, tagline e estratégia geral' },
    text: {
      en: 'Launch built on emotion and urgency: the cast posting on their own profiles, a push on premiere day and performance media aimed at the target audience.',
      pt: 'Lançamento apoiado em emoção e urgência: o elenco postando nos próprios perfis, push no dia da estreia e mídia de performance segmentada para o público-alvo.',
    },
    delivered: [
      { en: 'TV teaser and main spot', pt: 'Teaser e peça principal de TV' },
      { en: 'Social and paid media, with A/B tests and segmentation', pt: 'Social e mídia paga, com testes A/B e segmentações' },
      { en: 'OOH and the front page of O Globo', pt: 'OOH e capa do jornal O Globo' },
      { en: 'Pieces for the cast to post', pt: 'Peças para o elenco postar' },
      { en: 'Product placement', pt: 'Merchan' },
      { en: 'Full CRM: email, push, Smart Intervention, in-app highlight', pt: 'CRM completo: e-mail, push, Smart Intervention, destaque na plataforma' },
      { en: 'Collective and individual KVs', pt: 'KVs coletivos e individuais' },
    ],
    result: {
      en: '56,000+ new subscribers against a goal of 8,000. The goal was doubled in less than a week after the premiere.',
      pt: '56 mil+ novos assinantes para uma meta de 8 mil. A meta dobrou em menos de uma semana após a estreia.',
    },
  },
  {
    id: 'jogada',
    title: 'Jogada de Risco',
    text: { en: 'Launch campaign for the series.', pt: 'Campanha de lançamento da série.' },
    result: {
      en: 'More than twice the sales goal, with 46,000+ new users.',
      pt: 'Mais que o dobro da meta de vendas, com 46 mil+ novos usuários.',
    },
  },
  {
    id: 'os-outros',
    title: 'Os Outros',
    kv: '/img/osoutros-trio-03_120x68cm-800.webp',
    trailer: 'bfS1UtfC_Q0',
    text: {
      en: 'Third season: trailers, social cuts and a special activation with former Big Brother Brasil contestants that reached 7M+ organic views.',
      pt: 'Terceira temporada: trailers, cortes para social e uma ação especial com ex-BBBs que passou de 7 milhões de views orgânicos.',
    },
    result: {
      en: 'Two Golds at the G.E.M.A. Awards Latin America.',
      pt: 'Dois ouros no G.E.M.A. Awards Latin America.',
    },
  },
  {
    id: 'arcanjo',
    title: 'Arcanjo Renegado',
    text: { en: 'Launch campaign for the series.', pt: 'Campanha de lançamento da série.' },
  },
];

export function Featured() {
  const { t } = useLang();
  const [lead, ...rest] = cases;

  return (
    <section id="work" className="band ft">
      <div className="wrap">
        <div className="sec-h">
          <h2>{t({ en: 'Featured campaigns', pt: 'Campanhas em destaque' })}</h2>
          <p>{t({ en: 'Launches I led for Globoplay originals.', pt: 'Lançamentos que liderei para originais do Globoplay.' })}</p>
        </div>

        <article className="ft-lead">
          <KeyVisual title={lead.title} src={lead.kv} className="ft-kv" />
          <div className="ft-body">
            <h3>{lead.title}</h3>
            {lead.role && <p className="ft-role">{t(lead.role)}</p>}
            <p>{t(lead.text)}</p>
            {lead.delivered && (
              <ul className="ft-list">
                {lead.delivered.map((d) => (
                  <li key={d.en}>{t(d)}</li>
                ))}
              </ul>
            )}
            {lead.result && <p className="ft-result">{t(lead.result)}</p>}
          </div>
        </article>

        <div className="ft-grid">
          {rest.map((c) => (
            <article className="ft-card" key={c.id}>
              <KeyVisual title={c.title} src={c.kv} className="ft-kv" />
              <h3>{c.title}</h3>
              {c.role && <p className="ft-role">{t(c.role)}</p>}
              <p>{t(c.text)}</p>
              {c.result && <p className="ft-result">{t(c.result)}</p>}
              {c.trailer && (
                <a className="ft-trailer" href={`https://www.youtube.com/watch?v=${c.trailer}`} target="_blank" rel="noreferrer">
                  {t({ en: 'Watch the trailer', pt: 'Ver o trailer' })} ↗
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
