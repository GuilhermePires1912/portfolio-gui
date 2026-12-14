import { useLang } from '../i18n';
import type { L } from '../content/types';
import './career.css';

type Job = { when: L; company: string; role: L; points: L[] };

const jobs: Job[] = [
  {
    when: { en: 'Aug 2023 – now', pt: 'ago 2023 – hoje' },
    company: 'Globo / Globoplay',
    role: { en: 'Creative Analyst III (Senior)', pt: 'Analista de Criação III (Sênior)' },
    points: [
      { en: 'Lead multidisciplinary squads of up to 15 people: creative, media, CRM, OOH, TV and press', pt: 'Lidero squads multidisciplinares de até 15 pessoas: criação, mídia, CRM, OOH, TV e imprensa' },
      { en: 'Campaign strategy for B2C, B2B and B2B2C audiences; every 2026 campaign goal hit', pt: 'Estratégia de campanhas para B2C, B2B e B2B2C; todas as metas de campanha de 2026 batidas' },
      { en: 'Approve scripts, KVs, landing pages, emails and spots for TV, social and paid media', pt: 'Aprovo roteiros, KVs, landing pages, e-mails e vídeos para TV, social e mídia paga' },
      { en: 'CRM in Salesforce and RD Station: segmentation, A/B tests, CAC, LTV, retention and social listening', pt: 'CRM em Salesforce e RD Station: segmentação, testes A/B, CAC, LTV, retenção e social listening' },
      { en: 'Budget and negotiation with talent and production companies; the Claro TV distribution partnership', pt: 'Orçamento e negociação com talentos e produtoras; a parceria de distribuição com a Claro TV' },
      { en: 'Present campaigns to marketing managers, directors and the creators of the shows', pt: 'Apresento campanhas para gerentes e diretores de marketing e para os criadores das produções' },
    ],
  },
  {
    when: { en: 'Aug 2026 – now', pt: 'ago 2026 – hoje' },
    company: 'Zeer AI',
    role: { en: 'Full-stack / platform engineer (freelance, remote, US B2B)', pt: 'Full-stack / platform engineer (freelance, remoto, B2B dos EUA)' },
    points: [
      { en: 'Self-serve platform for an MCP server that connects B2B data to Claude, ChatGPT and Cursor', pt: 'Plataforma self-serve de um servidor MCP que conecta dados B2B ao Claude, ChatGPT e Cursor' },
      { en: 'Pull requests and documentation in English, explaining every technical decision', pt: 'PRs e documentação em inglês, explicando cada decisão técnica' },
    ],
  },
  {
    when: { en: 'Jun 2022 – Jul 2023', pt: 'jun 2022 – jul 2023' },
    company: 'Meta (Instagram)',
    role: { en: 'Content Specialist', pt: 'Especialista de Conteúdo' },
    points: [
      { en: 'Strategy and workshops for 20+ creators, clubs and agencies in sports, including Flamengo, Fluminense and Vasco', pt: 'Estratégia e workshops para 20+ criadores, clubes e agências de esportes, incluindo Flamengo, Fluminense e Vasco' },
      { en: 'Reels curation and trend tracking across Instagram, TikTok and Facebook', pt: 'Curadoria de Reels e acompanhamento de trends no Instagram, TikTok e Facebook' },
      { en: 'Performance reports in Portuguese and English', pt: 'Relatórios de performance em português e inglês' },
    ],
  },
  {
    when: { en: 'Nov 2021 – Jun 2022', pt: 'nov 2021 – jun 2022' },
    company: 'Agência Camisa 10',
    role: { en: 'Social Media / Marketing Coordinator', pt: 'Coordenador de Mídias Sociais / Marketing' },
    points: [
      { en: 'Coordinated a team of 6 for clients such as Juçaí, Estácio and Stanley', pt: 'Coordenei um time de 6 pessoas para clientes como Juçaí, Estácio e Stanley' },
      { en: 'Stanley e-commerce: full campaign plan and negotiation with influencers', pt: 'Stanley e-commerce: planejamento completo da campanha e negociação com influenciadores' },
      { en: 'Content planning, piece approval and reports (Power BI, Meta Business Suite, Buzzmonitor)', pt: 'Planejamento de conteúdo, aprovação de peças e relatórios (Power BI, Meta Business Suite, Buzzmonitor)' },
    ],
  },
  {
    when: { en: 'Mar 2019 – Nov 2021', pt: 'mar 2019 – nov 2021' },
    company: 'Feng Brasil / Golden Goal',
    role: { en: 'Product and Account Analyst', pt: 'Analista de Produto e Atendimento' },
    points: [
      { en: 'Biggest member-acquisition campaign in Brazilian football: Vasco’s base grew 456% in 14 days, to 178,000', pt: 'Maior campanha de aquisição de sócio-torcedor do futebol brasileiro: a base do Vasco cresceu 456% em 14 dias, até 178 mil' },
      { en: 'Email journeys by member type: active, abandoned cart, inactive, pending and overdue', pt: 'Jornadas de e-mail por tipo de sócio: ativos, carrinho abandonado, inativos, pendentes e inadimplentes' },
      { en: 'Product owner with the dev team (backlog and priorities in Jira); WhatsApp ticket bot', pt: 'Product owner com o time de desenvolvimento (backlog e prioridades no Jira); bot de ingressos no WhatsApp' },
      { en: 'Clients: Flamengo, Vasco, Santos and Juventude; stadium experience including Maracanã Hospitality', pt: 'Clientes: Flamengo, Vasco, Santos e Juventude; experiência no estádio, incluindo o Maracanã Hospitality' },
    ],
  },
  {
    when: { en: '2017 – 2019', pt: '2017 – 2019' },
    company: 'Skidun',
    role: { en: 'Intern', pt: 'Estágio' },
    points: [],
  },
];

const education: { what: L; where: string | L }[] = [
  { what: { en: 'BA in Advertising', pt: 'Publicidade e Propaganda' }, where: 'PUC-Rio, 2015 – 2019' },
  { what: { en: 'Full-stack development (JavaScript)', pt: 'Desenvolvimento full-stack (JavaScript)' }, where: 'Hashtag Treinamentos, 2025' },
  { what: { en: 'React front-end', pt: 'Front-end React' }, where: 'COTI Informática, 2024' },
  { what: { en: 'Building AI agents', pt: 'Construção de agentes de IA' }, where: { en: 'Globo internal course', pt: 'Curso interno Globo' } },
];

const languages: L[] = [
  { en: 'Portuguese, native', pt: 'Português, nativo' },
  { en: 'English, advanced (C1)', pt: 'Inglês, avançado (C1)' },
  { en: 'Spanish, intermediate', pt: 'Espanhol, intermediário' },
];

const skills: { area: L; list: string | L }[] = [
  { area: { en: 'Marketing', pt: 'Marketing' }, list: { en: 'Campaign concept and planning, media, content, squads, approvals, talent and influencer deals', pt: 'Conceito e planejamento de campanha, mídia, conteúdo, squads, aprovação de peças, negociação com talentos e influenciadores' } },
  { area: { en: 'Data and CRM', pt: 'Dados e CRM' }, list: 'SQL, PostgreSQL, Power BI, Excel, Salesforce, RD Station, HubSpot, A/B tests' },
  { area: { en: 'Media', pt: 'Mídia' }, list: 'Meta Ads Manager, Google Ads, Meta Business Suite, Buzzmonitor' },
  { area: { en: 'Engineering', pt: 'Engenharia' }, list: 'TypeScript, React, Next.js, Node.js, Prisma, Zod, Vitest, GitHub Actions, Supabase' },
  { area: { en: 'AI', pt: 'IA' }, list: { en: 'Claude Code, Cursor, ChatGPT, Gemini, AI agents, AI video and image tools', pt: 'Claude Code, Cursor, ChatGPT, Gemini, agentes de IA, ferramentas de vídeo e imagem com IA' } },
  { area: { en: 'Creative', pt: 'Criação' }, list: 'Figma, Photoshop, Canva, CapCut, Final Cut' },
];

export function Career() {
  const { t } = useLang();
  return (
    <section id="career" className="band cr">
      <div className="wrap">
        <div className="sec-h">
          <h2>{t({ en: 'Career', pt: 'Carreira' })}</h2>
          <p>{t({ en: 'Where I did it, and what I did there.', pt: 'Onde fiz, e o que fiz em cada lugar.' })}</p>
        </div>

        <ol className="cr-list">
          {jobs.map((j) => (
            <li className="cr-job" key={j.company}>
              <span className="cr-when">{t(j.when)}</span>
              <div className="cr-who">
                <h3>{j.company}</h3>
                <p>{t(j.role)}</p>
              </div>
              {j.points.length > 0 ? (
                <ul className="cr-points">
                  {j.points.map((p) => (
                    <li key={p.en}>{t(p)}</li>
                  ))}
                </ul>
              ) : (
                <span />
              )}
            </li>
          ))}
        </ol>

        <div className="cr-more">
          <div>
            <h4>{t({ en: 'Education', pt: 'Formação' })}</h4>
            <ul>
              {education.map((e) => (
                <li key={e.what.en}>
                  {t(e.what)}
                  <small>{typeof e.where === 'string' ? e.where : t(e.where)}</small>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>{t({ en: 'Languages', pt: 'Idiomas' })}</h4>
            <ul>
              {languages.map((l) => (
                <li key={l.en}>{t(l)}</li>
              ))}
            </ul>
          </div>
          <div className="cr-skills">
            <h4>{t({ en: 'Skills', pt: 'Habilidades' })}</h4>
            <dl>
              {skills.map((s) => (
                <div key={s.area.en}>
                  <dt>{t(s.area)}</dt>
                  <dd>{typeof s.list === 'string' ? s.list : t(s.list)}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
