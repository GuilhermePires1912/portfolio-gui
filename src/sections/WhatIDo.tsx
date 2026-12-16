import type { CSSProperties, ReactNode } from 'react';
import { useLang } from '../i18n';
import type { L } from '../content/types';
import { GoalChart } from './GoalChart';
import './what-i-do.css';

/** One layer of the stack: the tools, and what they do in plain words. */
type Layer = { layer: L; tools: string; what: L };

type Row = { title: L; text: L; tools?: L; stack?: Layer[]; preview: ReactNode };

const devStack: Layer[] = [
  {
    layer: { en: 'Languages', pt: 'Linguagens' },
    tools: 'TypeScript, JavaScript, SQL, HTML, CSS',
    what: { en: 'The base of everything below', pt: 'A base de tudo que vem abaixo' },
  },
  {
    layer: { en: 'Front-end', pt: 'Front-end' },
    tools: 'React, Next.js, React Native (Expo), Tailwind, Material UI, Vite',
    what: { en: 'Screens people see and use, on web and mobile', pt: 'As telas que a pessoa vê e usa, na web e no celular' },
  },
  {
    layer: { en: 'Back-end', pt: 'Back-end' },
    tools: 'Node.js, PostgreSQL, Prisma, Supabase, Zod',
    what: { en: 'Data stored, validated and served', pt: 'Dados guardados, validados e entregues' },
  },
  {
    layer: { en: 'Access', pt: 'Acesso' },
    tools: 'Clerk, OAuth, JWT, API keys',
    what: { en: 'Who gets in, and to what', pt: 'Quem entra, e no quê' },
  },
  {
    layer: { en: 'Delivery', pt: 'Entrega' },
    tools: 'Vitest, Git, GitHub Actions, Netlify, Render, Cloudflare',
    what: { en: 'Tested on every pull request, then deployed', pt: 'Testado em toda PR, depois publicado' },
  },
  {
    layer: { en: 'Data and AI', pt: 'Dados e IA' },
    tools: 'Power BI, Claude Code, Cursor, MCP, AI agents',
    what: { en: 'Reports for the team, and building with and for AI', pt: 'Relatórios para o time, e construir com IA e para IA' },
  },
];

/** A ship run, from typecheck to live. Lines print in order on hover. */
const steps: [string, string][] = [
  ['typecheck', '0 errors'],
  ['lint', 'clean'],
  ['tests', '1,150 passed'],
  ['build', 'dist/ ready'],
  ['deploy', 'live'],
];

const code = (
  <pre className="wd-code" aria-label="Terminal: npm run ship, with typecheck, lint, tests, build and deploy all passing">
    <span className="lg" style={{ '--d': 0 } as CSSProperties}>
      <span className="c">$</span> npm run ship
    </span>
    {steps.map(([step, out], i) => (
      <span className="lg" key={step} style={{ '--d': i + 1 } as CSSProperties}>
        <span className="k">✓</span> {step.padEnd(11)}
        <span className="c">{out}</span>
      </span>
    ))}
    <span className="lg cur" style={{ '--d': steps.length + 1 } as CSSProperties}>
      <span className="c">$</span> <i />
    </span>
  </pre>
);

const rows: Row[] = [
  {
    title: { en: 'Marketing strategy', pt: 'Estratégia de marketing' },
    text: {
      en: 'I lead the launch squads, up to 15 people across creative, media, CRM, OOH, TV and press. I set the communication strategy for each front and write the campaign concept and tagline.',
      pt: 'Lidero os squads de lançamento, até 15 pessoas entre criação, mídia, CRM, OOH, TV e imprensa. Defino a estratégia de comunicação de cada frente e escrevo o conceito e a tagline da campanha.',
    },
    tools: { en: 'Campaign planning, media, B2C, B2B, B2B2C', pt: 'Planejamento de campanha, mídia, B2C, B2B, B2B2C' },
    preview: (
      <img
        src="/img/gui-set-800.webp"
        alt="Guilherme directing Can Yaman on the El Turco promo day"
        loading="lazy"
      />
    ),
  },
  {
    title: { en: 'CRM and data', pt: 'CRM e dados' },
    text: {
      en: 'Journeys for each audience, active, inactive, cart abandonment and former subscribers, across email, push, Smart Intervention and premium highlights in the platform. Segmentation and A/B tests, with CAC, LTV and retention on the table every week.',
      pt: 'Jornadas para cada público, ativo, inativo, abandono de carrinho e ex-assinante, entre e-mail, push, Smart Intervention e destaque premium na plataforma. Segmentação e testes A/B, com CAC, LTV e retenção na mesa toda semana.',
    },
    tools: { en: 'Salesforce, RD Station, SQL, Power BI', pt: 'Salesforce, RD Station, SQL, Power BI' },
    preview: <GoalChart />,
  },
  {
    title: { en: 'Development', pt: 'Desenvolvimento' },
    text: {
      en: 'Full-stack developer. I take a product from the first document to production: interface, back end, database, sign-in and deploy. Experience at a US AI company, Zeer AI, with every pull request and document in English.',
      pt: 'Desenvolvedor full-stack. Levo um produto do primeiro documento até a produção: interface, back-end, banco de dados, login e deploy. Experiência numa empresa americana de IA, a Zeer AI, com PRs e documentação em inglês.',
    },
    stack: devStack,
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
              {r.tools && <small>{t(r.tools)}</small>}
              {r.stack && (
                <dl className="wd-stack">
                  {r.stack.map((x) => (
                    <div key={x.layer.en}>
                      <dt>{t(x.layer)}</dt>
                      <dd>
                        {x.tools}
                        <span>{t(x.what)}</span>
                      </dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
            <div className="wd-pv">{r.preview}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
