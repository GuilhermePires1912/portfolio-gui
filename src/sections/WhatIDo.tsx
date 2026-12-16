import type { ReactNode } from 'react';
import { useLang } from '../i18n';
import type { L } from '../content/types';
import './what-i-do.css';

type Row = { title: L; text: L; tools: string; preview: ReactNode };

/** Real results, read like a query on a launches table. Types in on hover. */
const query = (
  <div
    className="wd-sql"
    role="img"
    aria-label="Query result. Arcanjo Renegado: 71,000+ signups against a goal of 40,000. Veronika com K: 56,000+ signups against a goal of 8,000. Jogada de Risco: 44,000+ signups against a goal of 24,000."
  >
    <p className="q q1">
      <span className="p">crm=#</span> SELECT campaign, signups
    </p>
    <p className="q q2">
      <span className="p">{'   -#'}</span> FROM launches ORDER BY 2 DESC;
    </p>
    <div className="r r0">
      <span>arcanjo_renegado</span>
      <b>71,000+</b>
      <i>
        <em className="goal">goal 40,000</em>
      </i>
    </div>
    <div className="r r1">
      <span>veronika_com_k</span>
      <b>56,000+</b>
      <i>
        <em className="goal">goal 8,000</em>
      </i>
    </div>
    <div className="r r2">
      <span>jogada_de_risco</span>
      <b>44,000+</b>
      <i>
        <em className="goal">goal 24,000</em>
      </i>
    </div>
    <p className="q n">(3 rows)</p>
  </div>
);

const code = (
  <pre className="wd-code" aria-label="Code sketch">
    <span className="c">// one workspace per company</span>
    {'\n'}
    <span className="k">const</span> org = <span className="k">await</span> findByDomain(email)
    {'\n'}
    <span className="k">if</span> (!org) <span className="k">return</span> createWorkspace(user)
    {'\n'}
    <span className="k">return</span> requestToJoin(org, user)
  </pre>
);

const rows: Row[] = [
  {
    title: { en: 'Marketing strategy', pt: 'Estratégia de marketing' },
    text: {
      en: 'I lead the launch squads, up to 15 people across creative, media, CRM, OOH, TV and press. I set the communication strategy for each front and write the campaign concept and tagline.',
      pt: 'Lidero os squads de lançamento, até 15 pessoas entre criação, mídia, CRM, OOH, TV e imprensa. Defino a estratégia de comunicação de cada frente e escrevo o conceito e a tagline da campanha.',
    },
    tools: 'Campaign planning, media, B2C, B2B, B2B2C',
    preview: <img src="/img/osoutros-dupla-02_120x68cm-800.webp" alt="Os Outros key visual" loading="lazy" />,
  },
  {
    title: { en: 'CRM and data', pt: 'CRM e dados' },
    text: {
      en: 'Journeys for each audience, active, inactive, cart abandonment and former subscribers, across email, push, Smart Intervention and premium highlights in the platform. Segmentation and A/B tests, with CAC, LTV and retention on the table every week.',
      pt: 'Jornadas para cada público, ativo, inativo, abandono de carrinho e ex-assinante, entre e-mail, push, Smart Intervention e destaque premium na plataforma. Segmentação e testes A/B, com CAC, LTV e retenção na mesa toda semana.',
    },
    tools: 'Salesforce, RD Station, SQL, Power BI',
    preview: query,
  },
  {
    title: { en: 'Development', pt: 'Desenvolvimento' },
    text: {
      en: 'I build products from zero, from the product document and the brand to sign-up, workspaces, API keys and billing running in production.',
      pt: 'Construo produtos do zero, do documento de produto e da marca até cadastro, workspaces, chaves de API e cobrança rodando em produção.',
    },
    tools: 'TypeScript, React, Next.js, Postgres, Prisma, Supabase',
    preview: code,
  },
];

export function WhatIDo() {
  const { t } = useLang();
  return (
    <section id="about" className="band wd">
      <div className="wrap">
        <div className="sec-h">
          <h2>{t({ en: 'What I do', pt: 'O que eu faço' })}</h2>
          <p>{t({ en: 'Hover a row to see an example.', pt: 'Passe o cursor numa linha para ver um exemplo.' })}</p>
        </div>
        {rows.map((r) => (
          <div className="wd-row" key={r.title.en} tabIndex={0}>
            <h3>{t(r.title)}</h3>
            <div>
              <p>{t(r.text)}</p>
              <small>{r.tools}</small>
            </div>
            <div className="wd-pv">{r.preview}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
