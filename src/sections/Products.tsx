import { useLang } from '../i18n';
import type { L } from '../content/types';
import { Inspect } from '../lens/Lens';
import './products.css';

type Product = {
  name: string;
  meta: L;
  pitch: L;
  built: L[];
  stack: string;
  note?: L;
  link?: { href: string; label: string };
  /** What the lens shows over this product: the card as a component call. */
  code: string;
};

const products: Product[] = [
  {
    name: 'Zeer AI',
    meta: { en: 'Full-stack / platform engineer, freelance, since 2026', pt: 'Full-stack / platform engineer, freelance, desde 2026' },
    pitch: {
      en: 'Self-serve platform for an MCP server that brings B2B buying-intent data into AI assistants like Claude, ChatGPT and Cursor.',
      pt: 'Plataforma self-serve de um servidor MCP que leva dados de intenção de compra B2B para assistentes de IA como Claude, ChatGPT e Cursor.',
    },
    built: [
      {
        en: 'The whole customer journey: sign-up, onboarding, workspace provisioning, partner attribution and a dashboard for usage, billing and settings',
        pt: 'A jornada inteira do cliente: cadastro, onboarding, provisionamento de workspace, atribuição de parceiros e painel de uso, cobrança e configurações',
      },
      {
        en: 'Company accounts: one workspace per company, found by email domain, with join requests approved by the admin',
        pt: 'Contas por empresa: um workspace por empresa, descoberto pelo domínio do e-mail, com pedidos de entrada aprovados pelo admin',
      },
      {
        en: 'API keys shown once, with scopes, soft revocation and an audit trail',
        pt: 'Chaves de API exibidas uma única vez, com escopos, revogação suave e trilha de auditoria',
      },
      {
        en: 'OAuth revocation with a deny list instead of an allow list, removing a database write from every authenticated call',
        pt: 'Revogação de OAuth com lista de negação em vez de lista de permissão, tirando uma escrita no banco de cada chamada autenticada',
      },
      {
        en: 'A Postgres SECURITY DEFINER function as the contract between services, tested on disposable Neon branches in CI',
        pt: 'Uma função Postgres SECURITY DEFINER como contrato entre serviços, testada em branches descartáveis do Neon no CI',
      },
    ],
    stack: 'Next.js, TypeScript, Tailwind, Prisma, PostgreSQL (Neon), Clerk, Zod, Vitest, GitHub Actions, Render',
    code: '<Product\n  name="Zeer AI"\n  role="full-stack"\n  auth={clerkOrgs}\n  revoke="denyList"\n/>',
  },
  {
    name: 'Caretick',
    meta: { en: 'Personal project, built with AI, since 2026', pt: 'Projeto pessoal, feito com IA, desde 2026' },
    pitch: {
      en: 'Free medication reminders for the whole family, kids, older parents and pets: whoever confirms first closes the dose for everyone. Built with Claude Code, with me as the product owner directing the AI.',
      pt: 'Lembrete de remédio gratuito para a família inteira, filhos, pais idosos e pets: quem confirma primeiro fecha a dose para todos. Feito com Claude Code, comigo como dono do produto dirigindo a IA.',
    },
    built: [
      {
        en: 'Product: PRD, 6 architecture decision records, a 34-day schedule and a 22-task backlog',
        pt: 'Produto: PRD, 6 registros de decisão de arquitetura, cronograma de 34 dias úteis e backlog de 22 tarefas',
      },
      {
        en: 'Brand: name (care + tick), slogan "Care, right on time", logo, palette, type, tokens and tone of voice in three languages',
        pt: 'Marca: nome (care + tick), slogan "Care, right on time", logo, paleta, fonte, tokens e tom de voz em três idiomas',
      },
      {
        en: 'UX for patient safety: mandatory dose preview, double-dose warning, senior mode, status always in words, 4.5:1 contrast',
        pt: 'UX para segurança do paciente: prévia obrigatória da dose, aviso de dose dupla, modo sênior, status sempre em palavras, contraste 4,5:1',
      },
      {
        en: 'Engineering: zero-cost PWA, Web Push and Telegram reminders, offline use, about 1,150 automated tests, dose engine at 100% coverage',
        pt: 'Engenharia: PWA de custo zero, lembretes por Web Push e Telegram, uso offline, cerca de 1.150 testes automatizados, motor de doses com 100% de cobertura',
      },
    ],
    stack: 'Expo / React Native web, TypeScript, Supabase (Postgres, RLS, Edge Functions), Cloudflare Pages, GitHub Actions',
    note: { en: 'In staging, not launched yet.', pt: 'Em staging, ainda não lançado.' },
    link: { href: 'https://caretick.pages.dev', label: 'caretick.pages.dev' },
    code: '<Product\n  name="Caretick"\n  builtWith="Claude Code"\n  owner="me"\n  tests={1150}\n/>',
  },
];

type Tool = { k: string; name: L; text: L };

const tools: Tool[] = [
  {
    k: '35+',
    name: { en: 'Campaign dashboard', pt: 'Dashboard de campanhas' },
    text: {
      en: 'Started in Power BI and SQL, rebuilt from zero in React. It consolidates every agency’s volume sheets and is used by 35+ people at Globo.',
      pt: 'Começou em Power BI e SQL e foi refeito do zero em React. Consolida as planilhas de volumetria de cada agência e é usado por 35+ pessoas na Globo.',
    },
  },
  {
    k: 'R$ 4k+',
    name: { en: 'Ticket bot', pt: 'Bot de ingressos' },
    text: {
      en: 'WhatsApp bot that delivered QR-code tickets to club members, saving over R$ 4,000 per round.',
      pt: 'Bot de WhatsApp que distribuía ingressos por QR code para os sócios, com economia de mais de R$ 4 mil por rodada.',
    },
  },
  {
    k: '</>',
    name: { en: 'Tools for the team', pt: 'Ferramentas para o time' },
    text: {
      en: 'Landing pages, HTML emails and AI agents built for the campaign team, next to the work I approve.',
      pt: 'Landing pages, e-mails em HTML e agentes de IA feitos para o time de campanhas, junto do trabalho que aprovo.',
    },
  },
];

export function Products() {
  const { t } = useLang();
  return (
    <section id="products" className="band pd">
      <div className="wrap">
        <div className="sec-h">
          <h2>{t({ en: 'Products I built', pt: 'Produtos que construí' })}</h2>
          <p className="pd-hint">{t({ en: 'Hover a product to see it as code.', pt: 'Passe o cursor num produto para vê-lo em código.' })}</p>
        </div>

        {products.map((p) => (
          <Inspect className="pd-item" key={p.name} code={p.code}>
            <article>
              <header className="pd-head">
                <h3>{p.name}</h3>
                <p className="pd-meta">{t(p.meta)}</p>
              </header>
              <div className="pd-body">
                <p className="pd-pitch">{t(p.pitch)}</p>
                <div>
                  <ul className="pd-built">
                    {p.built.map((b) => (
                      <li key={b.en}>{t(b)}</li>
                    ))}
                  </ul>
                  <p className="pd-stack">{p.stack}</p>
                  {(p.note || p.link) && (
                    <p className="pd-note">
                      {p.note && t(p.note)}{' '}
                      {p.link && (
                        <a href={p.link.href} target="_blank" rel="noreferrer">
                          {p.link.label} ↗
                        </a>
                      )}
                    </p>
                  )}
                </div>
              </div>
            </article>
          </Inspect>
        ))}

        <div className="pd-tools">
          {tools.map((x) => (
            <div key={x.name.en}>
              <span className="k">{x.k}</span>
              <h4>{t(x.name)}</h4>
              <p>{t(x.text)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
