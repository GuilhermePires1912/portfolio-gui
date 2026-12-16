import { useLang } from '../i18n';
import { Inspect } from '../lens/Lens';
import { cvs } from '../content/cv';
import './contact.css';

const EMAIL = 'guipires1912@hotmail.com';
const PHONE = '+55 21 99699-3226';
const WHATSAPP = 'https://wa.me/5521996993226';

const links = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/gui-pires', text: 'linkedin.com/in/gui-pires' },
  { label: 'GitHub', href: 'https://github.com/GuilhermePires1912', text: 'github.com/GuilhermePires1912' },
];

export function Contact() {
  const { t } = useLang();
  return (
    <section id="contact" className="band ct">
      <div className="wrap">
        <div className="sec-h">
          <h2>{t({ en: 'Contact', pt: 'Contato' })}</h2>
          <p>{t({ en: 'Rio de Janeiro, open to remote work and relocation.', pt: 'Rio de Janeiro, aberto a remoto e relocação.' })}</p>
        </div>

        <Inspect className="ct-spot" code={`<Contact email="${EMAIL}" />`}>
          <div>
            <a className="ct-mail" href={`mailto:${EMAIL}`}>
              {EMAIL.split('@')[0]}@<wbr />
              {EMAIL.split('@')[1]}
            </a>
            <ul className="ct-list">
              <li>
                <span>WhatsApp</span>
                <a href={WHATSAPP} target="_blank" rel="noreferrer">
                  {PHONE} ↗
                </a>
              </li>
              {links.map((l) => (
                <li key={l.label}>
                  <span>{l.label}</span>
                  <a href={l.href} target="_blank" rel="noreferrer">
                    {l.text} ↗
                  </a>
                </li>
              ))}
              <li className="ct-cv">
                <span>CV (PDF)</span>
                <div>
                  {cvs.map((c) => (
                    <a key={c.label.en} href={t(c.file)} download>
                      {t(c.label)} ↓
                    </a>
                  ))}
                </div>
              </li>
            </ul>
          </div>
        </Inspect>
      </div>

      <footer className="ct-foot">
        <span>© 2026 Guilherme Pires</span>
        <span>
          {t({ en: 'Designed and built by me in React and TypeScript. ', pt: 'Desenhado e construído por mim em React e TypeScript. ' })}
          <a href="https://github.com/GuilhermePires1912/portfolio-gui" target="_blank" rel="noreferrer">
            {t({ en: 'See the code', pt: 'Ver o código' })} ↗
          </a>
        </span>
      </footer>
    </section>
  );
}
