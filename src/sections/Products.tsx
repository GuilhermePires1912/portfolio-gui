import { useLang } from '../i18n';
import type { L } from '../content/types';
import { Inspect } from '../lens/Lens';
import './products.css';

type Product = {
  name: L;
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
    name: { en: 'Self-serve AI platform', pt: 'Plataforma de IA self-serve' },
    meta: {
      en: 'Zeer AI, a US AI company · full-stack, freelance, since 2026',
      pt: 'Zeer AI, empresa americana de IA · full-stack, freelance, desde 2026',
    },
    pitch: {
      en: 'The platform where companies sign up on their own, get an access key and plug business data into AI assistants like Claude, ChatGPT and Cursor, without talking to sales.',
      pt: 'A plataforma onde as empresas se cadastram sozinhas, pegam uma chave de acesso e conectam dados de negócio a assistentes de IA como Claude, ChatGPT e Cursor, sem falar com vendas.',
    },
    built: [
      {
        en: 'The whole customer journey, from sign-up and onboarding to a dashboard for usage and settings',
        pt: 'A jornada inteira do cliente, do cadastro e do onboarding ao painel de uso e configurações',
      },
      {
        en: 'Company accounts: colleagues are found by their email domain and join once the admin approves',
        pt: 'Contas por empresa: colegas são encontrados pelo domínio do e-mail e entram quando o admin aprova',
      },
      {
        en: 'Access keys shown only once, which can be revoked at any time, with a record of who created each one',
        pt: 'Chaves de acesso exibidas uma única vez, revogáveis a qualquer momento, com registro de quem criou cada uma',
      },
      {
        en: 'Secure sign-in for AI assistants, with access that can be cut off instantly',
        pt: 'Login seguro para assistentes de IA, com acesso que pode ser cortado na hora',
      },
      {
        en: 'Automated tests on every change, run against a throwaway copy of the database',
        pt: 'Testes automáticos em toda mudança, rodando contra uma cópia descartável do banco',
      },
    ],
    stack: 'Next.js, TypeScript, Tailwind, Prisma, PostgreSQL (Neon), Clerk, OAuth, Zod, Vitest, GitHub Actions, Render',
    code: '<Product\n  name="Self-serve AI platform"\n  company="Zeer AI"\n  stack="full"\n  signup="self-serve"\n/>',
  },
  {
    name: { en: 'Caretick', pt: 'Caretick' },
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
          <Inspect className="pd-item" key={p.name.en} code={p.code}>
            <article>
              <header className="pd-head">
                <h3>{t(p.name)}</h3>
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
