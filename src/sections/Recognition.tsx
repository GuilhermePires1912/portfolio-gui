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

type Quote = { name: string; role: L; quote?: L };

/**
 * Recommendations from LinkedIn, quoted in their original words (not
 * translated). Cuts are marked with […]; never write a quote on someone's
 * behalf.
 */
const david =
  "Gui is an absolute legend. We brought him on to help us build the self-serve platform for our MCP and data APIs. […] He truly operated across the entire stack, from the database schema all the way to the UX. And he did it all while consistently delivering well QA’d code every day. […] His PRs explain the reasoning behind every product and engineering decision he made. […] I would work with him again in a heartbeat.";
const joyce =
  "I had the opportunity to work with Guilherme and during this time he demonstrated a good understanding of the dynamics within the Sports industry and was one of our go-to individuals for sports-related topics.";

const quotes: Quote[] = [
  {
    name: "David Noah",
    role: {
      en: "Co-founder & CTO, Zeer AI, managed Gui",
      pt: "Co-founder & CTO, Zeer AI, gestor do Gui",
    },
    quote: { en: david, pt: david },
  },
  {
    name: "Joyce Prestes",
    role: { en: "Meta, managed Gui", pt: "Meta, gestora do Gui" },
    quote: { en: joyce, pt: joyce },
  },
];

export function Recognition() {
  const { t } = useLang();
  const filled = quotes.filter((q) => q.quote);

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

        {filled.length > 0 && (
          <>
            <h3 className="rc-qh">
              {t({ en: "Recommendations", pt: "Recomendações" })}
            </h3>
            <div className="rc-quotes" lang="en">
              {filled.map((q) => (
                <figure key={q.name}>
                  <blockquote>{t(q.quote!)}</blockquote>
                  <figcaption>
                    {q.name}, {t(q.role)}
                  </figcaption>
                </figure>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
