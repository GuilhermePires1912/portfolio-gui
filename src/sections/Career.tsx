import { useLang } from '../i18n';
import type { L } from '../content/types';
import './career.css';

/**
 * `about`: one line of context on the company and the job. `points`: what Gui
 * did there, from his CV and profile text only. `work`: the projects, in a
 * mono line under the points.
 */
type Job = { when: L; company: string; role: L; about?: L; points: L[]; work?: L };

const jobs: Job[] = [
  {
    when: { en: 'Aug 2023 – now', pt: 'ago 2023 – hoje' },
    company: 'Globo / Globoplay',
    role: { en: 'Creative Analyst III (Senior)', pt: 'Analista de Criação III (Sênior)' },
    about: {
      en: 'Globoplay is Globo’s streaming service. I run the launch campaigns for its originals, from the concept to the results, all year round.',
      pt: 'O Globoplay é o streaming da Globo. Cuido das campanhas de lançamento dos originais, do conceito ao resultado, o ano inteiro.',
    },
    points: [
      { en: 'Lead multidisciplinary squads of up to 15 people: creative, media, CRM, OOH, TV and press', pt: 'Lidero squads multidisciplinares de até 15 pessoas: criação, mídia, CRM, OOH, TV e imprensa' },
      { en: 'Campaign strategy for B2C, B2B and B2B2C audiences; every 2026 campaign goal hit', pt: 'Estratégia de campanhas para B2C, B2B e B2B2C; todas as metas de campanha de 2026 batidas' },
      { en: 'Approve scripts, KVs, landing pages, emails and videos for TV, social and paid media, through a demanding approval line', pt: 'Aprovo roteiros, KVs, landing pages, e-mails e vídeos para TV, social e mídia paga, numa linha de aprovação exigente' },
      { en: 'Budget and negotiation with talent and production companies for shoots and campaigns', pt: 'Orçamento e negociação com talentos e produtoras para gravações e campanhas' },
      { en: 'B2B partnership with Claro TV to widen Globoplay’s distribution', pt: 'Parceria B2B com a Claro TV para ampliar a distribuição do Globoplay' },
      { en: 'Present campaigns to marketing managers and directors, and to the creators of the shows, such as Paulo Vieira (Pablo & Luisão) and José Junior (AfroReggae)', pt: 'Apresento campanhas para gerentes e diretores de marketing e para os criadores das produções, como Paulo Vieira (Pablo & Luisão) e José Junior (AfroReggae)' },
      { en: 'Built the team’s campaign dashboard (first in Power BI and SQL, then in React), used by 35+ people, plus landing pages, HTML emails and AI agents for the team', pt: 'Criei o dashboard de campanhas do time (primeiro em Power BI e SQL, depois em React), usado por 35+ pessoas, além de landing pages, e-mails em HTML e agentes de IA para a equipe' },
    ],
    work: {
      en: 'Veronika com K · Jogada de Risco · Arcanjo Renegado · Os Outros · Turma da Mônica: Origens · BBB 26 · Vermelho Sangue · Minha Mãe com Seu Pai · A Divisão · Cilada · Raul Seixas: Eu Sou',
      pt: 'Veronika com K · Jogada de Risco · Arcanjo Renegado · Os Outros · Turma da Mônica: Origens · BBB 26 · Vermelho Sangue · Minha Mãe com Seu Pai · A Divisão · Cilada · Raul Seixas: Eu Sou',
    },
  },
  {
    when: { en: 'Aug 2026 – now', pt: 'ago 2026 – hoje' },
    company: 'Zeer AI',
    role: { en: 'Full-stack / platform engineer (freelance, remote, US B2B)', pt: 'Full-stack / platform engineer (freelance, remoto, B2B dos EUA)' },
    about: {
      en: 'A US B2B company that brings buying-intent data into AI assistants like Claude, ChatGPT and Cursor. I build its self-serve platform, remotely and in English.',
      pt: 'Empresa americana B2B que leva dados de intenção de compra para assistentes de IA como Claude, ChatGPT e Cursor. Construo a plataforma self-serve, remoto e em inglês.',
    },
    points: [
      { en: 'The whole customer journey: sign-up and onboarding, company workspaces, partner attribution and a dashboard with usage, billing and settings', pt: 'A jornada inteira do cliente: cadastro e onboarding, workspaces por empresa, atribuição de parceiros e um painel com uso, cobrança e configurações' },
      { en: 'Access and security: accounts grouped by email domain with admin approval, API keys with scopes and an audit trail, OAuth access revocation', pt: 'Acesso e segurança: contas agrupadas por domínio de e-mail com aprovação do admin, chaves de API com escopos e trilha de auditoria, revogação de acesso OAuth' },
      { en: 'Integration tests on throwaway database branches and CI on every pull request; PRs and docs in English, explaining each technical decision', pt: 'Testes de integração em branches descartáveis do banco e CI em toda PR; PRs e documentação em inglês, explicando cada decisão técnica' },
    ],
  },
  {
    when: { en: '2024 – 2025', pt: '2024 – 2025' },
    company: 'Freelance',
    role: { en: 'Front-end developer (freelance and personal projects)', pt: 'Desenvolvedor front-end (freela e projetos pessoais)' },
    points: [
      { en: 'Portfolio site for client Ilana Sidi: React, TypeScript, Vite and Material UI, video data kept apart from the UI, Cloudinary thumbnails, Vimeo embeds and continuous deploy on Netlify', pt: 'Site de portfólio da cliente Ilana Sidi: React, TypeScript, Vite e Material UI, dados de vídeo separados da interface, thumbnails no Cloudinary, embeds do Vimeo e deploy contínuo no Netlify' },
      { en: 'Hotel admin panel built from scratch, without AI, to learn React architecture: Atomic Design, Context API and hooks, responsive Material UI', pt: 'Painel administrativo de hotel feito do zero, sem IA, para aprender arquitetura React: Atomic Design, Context API e hooks, Material UI responsivo' },
    ],
  },
  {
    when: { en: 'Jun 2022 – Jul 2023', pt: 'jun 2022 – jul 2023' },
    company: 'Meta (Instagram)',
    role: { en: 'Content Specialist', pt: 'Especialista de Conteúdo' },
    about: {
      en: 'Instagram’s sports vertical: creators, influencers, clubs and agencies.',
      pt: 'Vertical de esportes do Instagram: criadores, influenciadores, clubes e agências.',
    },
    points: [
      { en: 'Strategic advice and workshops for 20+ creators, influencers, clubs and agencies, including Flamengo, Fluminense and Vasco', pt: 'Assessoria estratégica e workshops para 20+ criadores, influenciadores, clubes e agências, incluindo Flamengo, Fluminense e Vasco' },
      { en: 'Curation of short videos (Reels) and tracking of trends and creators across Instagram, TikTok and Facebook', pt: 'Curadoria de vídeos curtos (Reels) e acompanhamento de trends e criadores no Instagram, TikTok e Facebook' },
      { en: 'Performance reports and analysis in Portuguese and English', pt: 'Relatórios e análises de performance em português e inglês' },
    ],
  },
  {
    when: { en: 'Nov 2021 – Jun 2022', pt: 'nov 2021 – jun 2022' },
    company: 'Agência Camisa 10',
    role: { en: 'Social Media / Marketing Coordinator', pt: 'Coordenador de Mídias Sociais / Marketing' },
    about: {
      en: 'Social media and marketing for brands in food, education and retail.',
      pt: 'Mídias sociais e marketing para marcas de alimentação, educação e varejo.',
    },
    points: [
      { en: 'Coordinated a communication and social media team of 6, for clients such as Juçaí and Estácio', pt: 'Coordenei um time de 6 pessoas de comunicação e mídias sociais, para clientes como Juçaí e Estácio' },
      { en: 'Social media planning and approval of scripts, KVs, landing pages, email marketing and videos', pt: 'Planejamento de redes sociais e aprovação de roteiros, KVs, landing pages, e-mail marketing e vídeos' },
      { en: 'Stanley e-commerce: the full campaign plan and the negotiation with influencers', pt: 'Stanley e-commerce: todo o planejamento da campanha e a negociação com influenciadores' },
      { en: 'Data cleanup and performance reports (Power BI, Meta Business Suite, Buzzmonitor)', pt: 'Tratamento de base e relatórios de performance (Power BI, Meta Business Suite, Buzzmonitor)' },
    ],
  },
  {
    when: { en: 'Mar 2019 – Nov 2021', pt: 'mar 2019 – nov 2021' },
    company: 'Feng Brasil / Golden Goal',
    role: { en: 'Product and Account Analyst', pt: 'Analista de Produto e Atendimento' },
    about: {
      en: 'Member programs (sócio-torcedor) and matchday experience for Brazilian football clubs, at Grupo Sisu.',
      pt: 'Programas de sócio-torcedor e experiência de jogo para clubes do futebol brasileiro, no Grupo Sisu.',
    },
    points: [
      { en: 'Biggest member-acquisition campaign in Brazilian football: Vasco’s base grew 456% in 14 days, to 178,000', pt: 'Maior campanha de aquisição de sócio-torcedor do futebol brasileiro: a base do Vasco cresceu 456% em 14 dias, até 178 mil' },
      { en: 'Member acquisition campaigns and account management for Flamengo, Vasco, Santos and Juventude', pt: 'Campanhas de aquisição de sócios e atendimento a Flamengo, Vasco, Santos e Juventude' },
      { en: 'Wrote and sent the email journeys for each member type: active, abandoned cart, inactive, pending and overdue', pt: 'Produzia e enviava as jornadas de e-mail para cada tipo de sócio: ativos, carrinho abandonado, inativos, pendentes e inadimplentes' },
      { en: 'Product owner with the dev team: backlog and priorities for features and fixes in Jira', pt: 'Product owner com o time de desenvolvimento: backlog e priorização de funcionalidades e correções no Jira' },
      { en: 'WhatsApp chatbot that sped up QR-code ticket delivery, saving R$ 4,000+ per round', pt: 'Chatbot de WhatsApp que agilizou a entrega de ingressos por QR code, com economia de R$ 4 mil+ por rodada' },
      { en: 'Matchday experience, including Maracanã Hospitality, and performance reports', pt: 'Experiência no estádio, incluindo o Maracanã Hospitality, e relatórios de performance' },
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
              <div className="cr-what">
                {j.about && <p className="cr-about">{t(j.about)}</p>}
                {j.points.length > 0 && (
                  <ul className="cr-points">
                    {j.points.map((p) => (
                      <li key={p.en}>{t(p)}</li>
                    ))}
                  </ul>
                )}
                {j.work && <p className="cr-work">{t(j.work)}</p>}
              </div>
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
