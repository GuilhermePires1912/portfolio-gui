import { useLang } from "../i18n";
import type { L } from "../content/types";
import "./recognition.css";

const awards: { prize: L; campaign: string }[] = [
  {
    prize: { en: "Gold, Program Campaign", pt: "Ouro, Program Campaign" },
    campaign: "Os Outros",
  },
  {
    prize: {
      en: "Gold, Integrated Promotional Campaign for an Original Series",
      pt: "Ouro, Campanha Promocional Integrada para Série Original",
    },
    campaign: "Os Outros",
  },
  {
    prize: {
      en: "Copywriting and Sound Design",
      pt: "Copywriting e Sound Design",
    },
    campaign: "Turma da Mônica: Origens",
  },
];

type Quote = { name: string; title: string; company: string; relation: L; quote: string; href: string; photo: string };

/**
 * Recommendations from LinkedIn. The person comes first (name, title,
 * company); the quote is a short excerpt in their original English, with
 * cuts marked by […] or an ellipsis. Never write a quote on someone's behalf.
 */
const RECS = "https://www.linkedin.com/in/gui-pires/details/recommendations/";

const quotes: Quote[] = [
  {
    name: "David Noah",
    title: "Co-founder & CTO",
    company: "Zeer AI",
    relation: { en: "Managed Gui directly", pt: "Gestor direto do Gui" },
    quote:
      "Gui is an absolute legend. […] He truly operated across the entire stack, from the database schema all the way to the UX.",
    href: RECS,
    photo: "/img/rec-david-noah-320.webp",
  },
  {
    name: "Joyce Prestes",
    title: "Lead, AI Products & Content Engineering",
    company: "Meta",
    relation: { en: "Managed Gui directly", pt: "Gestora direta do Gui" },
    quote: "…one of our go-to individuals for sports-related topics.",
    href: RECS,
    photo: "/img/rec-joyce-prestes-320.webp",
  },
];

export function Recognition() {
  const { t } = useLang();

  return (
    <section id="recognition" className="band rc">
      <div className="wrap">
        <div className="sec-h">
          <h2>{t({ en: "Awards", pt: "Prêmios" })}</h2>
          <p>G.E.M.A. Awards Latin America</p>
        </div>
        <ol className="rc-awards">
          {awards.map((a) => (
            <li key={a.prize.en}>
              <span className="rc-prize">{t(a.prize)}</span>
              <span className="rc-camp">{a.campaign}</span>
            </li>
          ))}
        </ol>

      </div>
    </section>
  );
}

/** Recommendations get their own section, high on the page, right after Featured campaigns. */
export function Recommendations() {
  const { t } = useLang();

  return (
    <section id="recommendations" className="band rc">
      <div className="wrap">
        <div className="sec-h">
          <h2>{t({ en: "Recommendations", pt: "Recomendações" })}</h2>
        </div>
        <div className="rc-quotes">
          {quotes.map((q) => (
            <figure key={q.name}>
              <figcaption>
                <img className="rc-photo" src={q.photo} alt={q.name} width={160} height={160} loading="lazy" />
                <span className="rc-name">{q.name}</span>
                <span className="rc-title">
                  {q.title} <b>{q.company}</b>
                </span>
                <span className="rc-rel">{t(q.relation)}</span>
              </figcaption>
              <blockquote lang="en">“{q.quote}”</blockquote>
              <a className="rc-link" href={q.href} target="_blank" rel="noreferrer">
                {t({ en: "Full recommendation on LinkedIn", pt: "Recomendação completa no LinkedIn" })} ↗
              </a>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
