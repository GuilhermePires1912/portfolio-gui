import type { L } from './types';

/** The three CV versions, one PDF per language, served from /cv. */
export const cvs: { label: L; file: L }[] = [
  {
    label: { en: 'Marketing + Dev', pt: 'Marketing + Dev' },
    file: { en: '/cv/guilherme-pires-marketing-dev-en.pdf', pt: '/cv/guilherme-pires-marketing-dev-pt.pdf' },
  },
  {
    label: { en: 'Marketing', pt: 'Publicidade' },
    file: { en: '/cv/guilherme-pires-marketing-en.pdf', pt: '/cv/guilherme-pires-publicidade-pt.pdf' },
  },
  {
    label: { en: 'Developer', pt: 'Desenvolvedor' },
    file: { en: '/cv/guilherme-pires-developer-en.pdf', pt: '/cv/guilherme-pires-desenvolvedor-pt.pdf' },
  },
];
