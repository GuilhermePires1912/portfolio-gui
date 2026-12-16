import { LangProvider } from './i18n';
import { ThemeProvider } from './theme';
import { LensProvider } from './lens/Lens';
import { Header } from './components/site/Header';
import { Hero } from './sections/Hero';
import { WhatIDo } from './sections/WhatIDo';
import { Featured } from './sections/Featured';
import { Campaigns } from './sections/Campaigns';
import { Backstage } from './sections/Backstage';
import { Products } from './sections/Products';
import { Career } from './sections/Career';
import { Recognition, Recommendations } from './sections/Recognition';
import { Contact } from './sections/Contact';
import './styles/tokens.css';
import './styles/base.css';

/**
 * Page order is fixed here once. Each section owns its file, styles and
 * content, so the section PRs can be built and merged in any order.
 */
export default function App() {
  return (
    <ThemeProvider>
      <LangProvider>
        <LensProvider>
          <Header />
          <main id="top">
            <Hero />
            <WhatIDo />
            <Featured />
            <Recommendations />
            <Campaigns />
            <Backstage />
            <Products />
            <Career />
            <Recognition />
            <Contact />
          </main>
        </LensProvider>
      </LangProvider>
    </ThemeProvider>
  );
}
