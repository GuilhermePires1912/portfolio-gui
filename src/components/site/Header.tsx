import { useEffect, useState } from 'react';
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
  const [menu, setMenu] = useState(false);

  // The phone menu closes on Escape and when the screen grows past the phone layout.
  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenu(false);
    const wide = matchMedia('(min-width: 761px)');
    const onWide = () => wide.matches && setMenu(false);
    addEventListener('keydown', onKey);
    wide.addEventListener('change', onWide);
    return () => {
      removeEventListener('keydown', onKey);
      wide.removeEventListener('change', onWide);
    };
  }, [menu]);

  const themeLabel = theme === 'light' ? t({ en: 'Dark', pt: 'Escuro' }) : t({ en: 'Light', pt: 'Claro' });

  return (
    <header className={`hd${menu ? ' hd-open' : ''}`}>
      <a className="hd-me" href="#top" onClick={() => setMenu(false)}>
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
        <a className="hd-cv hd-wide" href={t(cvs[0]!.file)} download>
          CV <span aria-hidden="true">↓</span>
        </a>
        <button
          type="button"
          className="hd-wide"
          aria-pressed={source}
          onClick={toggleSource}
          title={t({ en: 'View the page as code', pt: 'Ver a página em código' })}
        >
          &lt;/&gt; Source
        </button>
        <button type="button" className="hd-wide" onClick={toggle} aria-label={t({ en: 'Switch theme', pt: 'Trocar tema' })}>
          {themeLabel}
        </button>
        <div className="hd-lang" role="group" aria-label={t({ en: 'Language', pt: 'Idioma' })}>
          <button type="button" lang="en" aria-pressed={lang === 'en'} onClick={() => setLang('en')}>
            EN
          </button>
          <span aria-hidden="true">|</span>
          <button type="button" lang="pt" aria-pressed={lang === 'pt'} onClick={() => setLang('pt')}>
            PT
          </button>
        </div>
        <button
          type="button"
          className="hd-burger"
          aria-expanded={menu}
          aria-controls="hd-menu"
          onClick={() => setMenu((m) => !m)}
        >
          <span aria-hidden="true" className="hd-bars" />
          {menu ? t({ en: 'Close', pt: 'Fechar' }) : 'Menu'}
        </button>
      </div>

      {/* Phone menu: sections, CVs, theme and Source. */}
      <div id="hd-menu" className="hd-menu" hidden={!menu}>
        <nav aria-label={t({ en: 'Sections', pt: 'Seções' })}>
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setMenu(false)}>
              {t(l.label)}
            </a>
          ))}
        </nav>
        <div className="hd-menu-cv">
          <span>CV (PDF)</span>
          {cvs.map((c) => (
            <a key={c.label.en} href={t(c.file)} download>
              {t(c.label)} ↓
            </a>
          ))}
        </div>
        <div className="hd-menu-tools">
          <button type="button" onClick={toggle}>
            {themeLabel}
          </button>
          <button
            type="button"
            aria-pressed={source}
            onClick={() => {
              toggleSource();
              setMenu(false);
            }}
          >
            &lt;/&gt; Source
          </button>
        </div>
      </div>
    </header>
  );
}
