import type { ReactNode } from 'react';
import { useLang } from '../i18n';
import type { L } from '../content/types';
import './what-i-do.css';

type Row = { title: L; text: L; tools: string; preview: ReactNode };

const journey = (
  <svg className="wd-flow" viewBox="0 0 300 188" role="img" aria-label="CRM journey: email, push, in-app, premium highlight">
    <path d="M60 54 H150 M150 54 V134 M150 134 H240" />
    <rect x="14" y="38" width="92" height="32" />
    <text x="26" y="58">email</text>
    <rect x="104" y="38" width="92" height="32" />
    <text x="116" y="58">push</text>
    <rect x="104" y="118" width="92" height="32" />
    <text x="116" y="138">in-app</text>
    <rect x="194" y="118" width="92" height="32" />
    <text x="206" y="138">premium</text>
  </svg>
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
      en: 'Concepts, taglines and launch plans for series and shows. I lead squads of up to 15 people across creative, media, CRM, OOH, TV and press, and approve every piece.',
      pt: 'Conceitos, taglines e planos de lançamento para séries e programas. Lidero squads de até 15 pessoas entre criação, mídia, CRM, OOH, TV e imprensa, e aprovo cada peça.',
    },
    tools: 'Campaign planning, media, B2C, B2B, B2B2C',
    preview: <img src="/img/osoutros-dupla-02_120x68cm-800.webp" alt="Os Outros key visual" loading="lazy" />,
  },
  {
    title: { en: 'CRM and data', pt: 'CRM e dados' },
    text: {
      en: 'Journeys across email, push and in-app highlights. Segmentation and A/B tests, with CAC, LTV and retention on the table every week.',
      pt: 'Jornadas entre e-mail, push e destaques dentro da plataforma. Segmentação e testes A/B, com CAC, LTV e retenção na mesa toda semana.',
    },
    tools: 'Salesforce, RD Station, SQL, Power BI',
    preview: journey,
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
