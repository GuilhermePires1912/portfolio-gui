import type { L } from './types';

export type Video = { src: string; label: string };

export type Campaign = {
  slug: string;
  title: string;
  year?: number;
  kind: L;
  text: L;
  /** Card image (800 px). Without one, the typographic placeholder is used. */
  thumb?: string;
  /** The card image is vertical: show it whole instead of cropping. */
  thumbVertical?: boolean;
  /** Large images for the detail view (1600 px). */
  gallery: string[];
  videos: Video[];
  /** Official trailer on YouTube: the video id and where it is published. */
  trailer?: { youtube: string; source: string };
  extra?: { title: L; text: L; images: string[] };
  /** Press coverage backing the numbers in the text. */
  sources?: { label: string; href: string }[];
};

const img = (name: string, w: 800 | 1600 = 1600) => `/img/${name}-${w}.webp`;

/**
 * Cuts are on files.catbox.moe. The principal trailers, once on a temporary
 * host that expired, now point to their official YouTube uploads.
 */
export const campaigns: Campaign[] = [
  {
    slug: 'turma-da-monica',
    title: 'Turma da Mônica: Origens',
    year: 2024,
    kind: { en: 'Trailer, social and OOH', pt: 'Trailer, social e OOH' },
    text: {
      en: 'Campaign for the Globoplay original series, with trailers, social cuts and a themed Rio de Janeiro light rail. Awarded for copywriting and sound design at the G.E.M.A. Awards Latin America.',
      pt: 'Campanha da série original Globoplay, com trailers, cortes para social e o VLT do Rio tematizado. Premiada em Copywriting e Sound Design no G.E.M.A. Awards Latin America.',
    },
    thumb: img('monica-kv-horiz', 800),
    trailer: { youtube: 'KZEO3WTMMPM', source: 'Globoplay' },
    gallery: [img('monica-kv-horiz'), img('monica-kv-vert')],
    videos: [
      { src: 'https://files.catbox.moe/yei1ad.mp4', label: 'Social 1' },
      { src: 'https://files.catbox.moe/p6phh4.mp4', label: 'Social 2' },
      { src: 'https://files.catbox.moe/5mqjvx.mp4', label: 'Fun track 16:9' },
      { src: 'https://files.catbox.moe/k0vo6z.mp4', label: 'Fun track 9:16' },
    ],
    extra: {
      title: { en: 'Special project: the light rail', pt: 'Projeto especial: VLT' },
      text: {
        en: "Rio's light rail was wrapped in the series, with Sansão's ears on the train cars. An OOH activation that made the news and spread on social.",
        pt: 'O VLT do Rio foi tematizado com a série, com as orelhas do Sansão nas composições. Uma ativação OOH que virou notícia e se espalhou nas redes.',
      },
      images: [img('monica-vlt1'), img('monica-vlt2')],
    },
  },
  {
    slug: 'bbb-26',
    title: 'BBB 26',
    year: 2026,
    kind: { en: 'Social', pt: 'Social' },
    text: {
      en: 'The edition with the biggest reach and interactions in the history of the Globoplay Instagram profile. The season passed 12 billion views on TV Globo’s social profiles in its first month, and was the most-watched edition ever on Globoplay, with 36% more reach than BBB 25.',
      pt: 'A edição de maior alcance e interações da história do Instagram do Globoplay. A temporada passou de 12 bilhões de visualizações nas redes da TV Globo no primeiro mês e foi a edição mais consumida da história do Globoplay, com 36% mais alcance que o BBB 25.',
    },
    sources: [
      { label: 'Omelete, 25/02/2026', href: 'https://www.omelete.com.br/series-tv/bbb-26-recorde-primeiro-mes-programa' },
      { label: 'O Povo, 22/04/2026', href: 'https://www.opovo.com.br/divirtase/bbb/2026/04/22/bbb-26-final-lidera-o-x-desde-2020-e-tem-alta-audiencia.html' },
    ],
    thumb: img('bbb26-kv', 800),
    thumbVertical: true,
    gallery: [img('bbb26-kv')],
    videos: [],
  },
  {
    slug: 'vermelho-sangue',
    title: 'Vermelho Sangue',
    year: 2025,
    kind: { en: 'Trailer and social', pt: 'Trailer e social' },
    text: {
      en: 'Thriller series: high-impact trailers and vertical cuts for social.',
      pt: 'Série de suspense: trailers de impacto e cortes verticais para as redes.',
    },
    thumb: img('vs-kv-horiz', 800),
    gallery: [img('vs-kv-horiz'), img('vs-kv-vert')],
    videos: [
      { src: 'https://files.catbox.moe/b4655l.mp4', label: 'Promo 60s' },
      { src: 'https://files.catbox.moe/4k5dj4.mp4', label: 'Janela' },
      { src: 'https://files.catbox.moe/roiw98.mp4', label: 'Queda' },
      { src: 'https://files.catbox.moe/i8vqv8.mp4', label: 'Banheiro' },
    ],
  },
  {
    slug: 'minha-mae-com-seu-pai',
    title: 'Minha Mãe com Seu Pai',
    year: 2025,
    kind: { en: 'Season 2: trailer and social', pt: 'Temporada 2: trailer e social' },
    text: {
      en: 'Second season of the reality show: launch trailers, performance cuts and social, including the vertical format that performed best that season.',
      pt: 'Segunda temporada do reality: trailers de lançamento, cortes de performance e social, incluindo o formato vertical de maior impacto da temporada.',
    },
    thumb: img('minhamae-kv3', 800),
    gallery: [img('minhamae-kv3'), img('minhamae-kv'), img('minhamae-kv2')],
    videos: [
      { src: 'https://files.catbox.moe/h6j3e1.mp4', label: 'Trailer 30s' },
      { src: 'https://files.catbox.moe/f6toh7.mp4', label: 'Vertical 9:16' },
      { src: 'https://files.catbox.moe/2rrrol.mp4', label: 'Social' },
    ],
  },
  {
    slug: 'a-divisao',
    title: 'A Divisão',
    year: 2024,
    kind: { en: 'Season 4: trailer and teasers', pt: 'Temporada 4: trailer e teasers' },
    text: {
      en: 'Police drama: math-themed teasers for social and the launch trailer.',
      pt: 'Série policial: teasers com conceitos matemáticos para social e o trailer de lançamento.',
    },
    thumb: img('a-divisao-kv-horiz', 800),
    trailer: { youtube: 'FFlzHY05v4Y', source: 'Globoplay' },
    gallery: [img('a-divisao-kv-horiz'), img('a-divisao-kv-vert')],
    videos: [
      { src: 'https://files.catbox.moe/59bhph.mp4', label: 'Multiplication' },
      { src: 'https://files.catbox.moe/mqy45y.mp4', label: 'Subtraction' },
      { src: 'https://files.catbox.moe/dkt5kw.mp4', label: 'Sum' },
    ],
  },
  {
    slug: 'cilada',
    title: 'Cilada',
    year: 2024,
    kind: { en: 'Season 1: trailer and social', pt: 'Temporada 1: trailer e social' },
    text: {
      en: 'Launch of the first season: 90s and 60s trailers and a full social package in several formats.',
      pt: 'Lançamento da primeira temporada: trailers de 90s e 60s e um pacote completo de social em vários formatos.',
    },
    thumb: img('cilada-kv', 800),
    gallery: [img('cilada-kv'), img('cilada-kv2'), img('cilada-poster')],
    videos: [
      { src: 'https://files.catbox.moe/gwk9qj.mp4', label: 'Trailer 60s' },
      { src: 'https://files.catbox.moe/aezc1f.mp4', label: 'Scenes 9:16' },
      { src: 'https://files.catbox.moe/h3ziut.mp4', label: 'YouTube bumper' },
      { src: 'https://files.catbox.moe/x8f7g1.mp4', label: 'Feed 9:16' },
    ],
  },
  {
    slug: 'raul-seixas',
    title: 'Raul Seixas: Eu Sou',
    year: 2025,
    kind: { en: 'Trailer and music', pt: 'Trailer e música' },
    text: {
      en: 'Musical special: a widescreen trailer, 60s versions for TV and social, and vertical cuts.',
      pt: 'Especial musical: trailer para telão, versões de 60s para TV e social, e cortes verticais.',
    },
    thumb: img('raul-kv', 800),
    trailer: { youtube: 'j2LPE5paeK8', source: 'Billboard Brasil' },
    gallery: [img('raul-kv'), img('raul-kv-noite'), img('raul-kv-dia')],
    videos: [
      { src: 'https://files.catbox.moe/ftybzt.mp4', label: 'Reacts 60s' },
      { src: 'https://files.catbox.moe/0kv6wk.mp4', label: '30s 9:16' },
    ],
  },
];
