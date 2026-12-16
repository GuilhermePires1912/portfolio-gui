import { useLang } from '../../i18n';
import { useTheme } from '../../theme';
import { useLens } from '../../lens/Lens';
import type { L } from '../../content/types';
import { cvs } from '../../content/cv';
import './header.css';

const links: { href: string; label: L }[] = [
  { href: '#work', label: { en: 'Work', pt: 'Trabalhos' } },
  { href: '#products', label: { en: 'Products', pt: 'Produtos' } },
  { href: '#career', label: { en: 'Career', pt: 'Carreira' } },
  { href: '#contact', label: { en: 'Contact', pt: 'Contato' } },
];

export function Header() {
  const { lang, setLang, t } = useLang();
  const { theme, toggle } = useTheme();
  const { source, toggleSource } = useLens();

  return (
    <header className="hd">
      <a className="hd-me" href="#top">
        Guilherme Pires
      </a>
      <nav className="hd-nav" aria-label={t({ en: 'Sections', pt: 'Seções' })}>
        {links.map((l) => (
          <a key={l.href} href={l.href}>
            {t(l.label)}
          </a>
        ))}
      </nav>
      <div className="hd-tools">
        <a className="hd-cv" href={t(cvs[0]!.file)} download>
          CV <span aria-hidden="true">↓</span>
        </a>
        <button
          type="button"
          aria-pressed={source}
          onClick={toggleSource}
          title={t({ en: 'View the page as code', pt: 'Ver a página em código' })}
        >
          &lt;/&gt; Source
        </button>
        <button type="button" onClick={toggle} aria-label={t({ en: 'Switch theme', pt: 'Trocar tema' })}>
          {theme === 'light' ? t({ en: 'Dark', pt: 'Escuro' }) : t({ en: 'Light', pt: 'Claro' })}
        </button>
        <button
          type="button"
          className="hd-lang"
          onClick={() => setLang(lang === 'en' ? 'pt' : 'en')}
          aria-label={lang === 'en' ? 'Ler em português' : 'Read in English'}
        >
          {lang === 'en' ? 'PT' : 'EN'} <span aria-hidden="true">↓</span>
        </button>
      </div>
      {lang === 'en' && (
        <p className="hd-note">
          Leia em português <span aria-hidden="true">↗</span>
        </p>
      )}
    </header>
  );
}
