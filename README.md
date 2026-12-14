# Guilherme Pires — portfolio

Marketing strategist and full-stack developer. This is the source of [guilhermepires.netlify.app](https://guilhermepires.netlify.app/), designed and built from zero.

## Stack

React 18, TypeScript (strict), Vite 5 and plain CSS. No UI library.

## Run it

```bash
npm install
npm run dev
```

`npm run build` typechecks and builds to `dist/`.

## How it is organised

```
src/
  App.tsx            providers, header and sections in page order
  i18n.tsx           EN / PT (opens in English), saved in localStorage
  theme.tsx          light / dark, saved in localStorage
  lens/              the X-ray lens: shows the markup under the cursor on marked spots,
                     and the whole page as a blueprint with "Source"
  components/site/   header, key visual
  sections/          one file per section, each with its own CSS and copy
  content/           shared types and the campaign list
  styles/            tokens and base styles
public/img/          WebP images at 800 and 1600 px
scripts/             image optimisation
```

### The lens

Wrap anything in `<Inspect code="…">` to make it a lens spot. With `fit`, the snippet is drawn over the whole element (used on the name); without it, the spot is labelled with the snippet and its children show their own markup.

### Copy

Every string is `{ en, pt }` and goes through `useLang().t()`. Testimonials render only once their real text is added in `src/sections/Recognition.tsx`.

### Images

Originals stay outside the repo. To regenerate the WebP files:

```bash
npm run images -- "/path/to/originals"
```

## Deploy

Netlify builds from `netlify.toml` (`npm run build`, publishes `dist`).
