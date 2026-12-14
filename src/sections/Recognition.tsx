import { useLang } from '../i18n';
import type { L } from '../content/types';
import './recognition.css';

const awards: { prize: L; campaign: string }[] = [
  { prize: { en: 'Gold, Program Campaign', pt: 'Ouro, Program Campaign' }, campaign: 'Os Outros' },
  {
    prize: {
      en: 'Gold, Integrated Promotional Campaign for an Original Series',
      pt: 'Ouro, Campanha Promocional Integrada para Série Original',
    },
    campaign: 'Os Outros',
  },
  { prize: { en: 'Copywriting and Sound Design', pt: 'Copywriting e Sound Design' }, campaign: 'Turma da Mônica: Origens' },
];

type Quote = { name: string; role: L; quote?: L };

/**
 * Testimonials from LinkedIn. A quote is shown only once its text is filled in
 * here: never write one on someone's behalf.
 */
const quotes: Quote[] = [
  { name: 'David', role: { en: 'Co-founder, Zeer AI', pt: 'Co-founder, Zeer AI' } },
  { name: 'Joyce Prestes', role: { en: 'Manager, Meta', pt: 'Gerente, Meta' } },
];

export function Recognition() {
  const { t } = useLang();
  const filled = quotes.filter((q) => q.quote);

  return (
    <section id="recognition" className="band rc">
      <div className="wrap">
        <div className="sec-h">
          <h2>{t({ en: 'Awards', pt: 'Prêmios' })}</h2>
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
          <div className="rc-quotes">
            {filled.map((q) => (
              <figure key={q.name}>
                <blockquote>{t(q.quote!)}</blockquote>
                <figcaption>
                  {q.name}, {t(q.role)}
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
