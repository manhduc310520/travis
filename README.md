# FABi CMS Design System

The design system of FABi CMS: the `@fabi/ui` React package and its documentation site.

- Docs site (Storybook): https://manhduc310520.github.io/travis/
- Package: `packages/fabi-ui` (README, CHANGELOG), published to GitHub Packages; install steps on the
  site's **Getting Started** page.
- How to contribute, release and upgrade: `CONTRIBUTING.md`.

## Run

```bash
npm install --legacy-peer-deps
(cd packages/fabi-ui && npm install && npm run build)   # the docs read some @fabi/ui entry points from dist/
npm run storybook        # http://localhost:6007
npm test                 # every story renders; a11y violations are reported, not failing
npm run test:a11y        # strict a11y (axe violations fail), Geek Blue
npm run test:a11y -- cyan        # one brand; `-- all` runs the five brands one after another
npm run test:a11y -- cyan dark   # Dark mode; `-- dark` = Geek Blue dark, `-- all dark` = the five brands
npm run test:a11y -- vi          # docs language VN (default en); combines with a brand and a mode
npm run check:names      # no upstream library names anywhere in the repo (exit 1 if any)
```

## What is where

- `packages/fabi-ui/`: the package. `src/theme.ts` (5 brands × Light / Dark), `src/FabiProvider.tsx`, the FABi
  components (PageHeader, FilterBar, StatisticCard, SearchModal), the FABi icon set (`icons/`, generated
  `src/fabi-icons.ts`), accessibility patches (`src/a11yFixes.ts`, `src/styles.css`). `npm run build` writes `dist/`
  (tsc, then `scripts/gen-stubs.mjs` for the subpath entry points, locales and CSS).
- `src/components/<name>/`: one docs page per component (`<Title>.stories.tsx`: the page in both languages and
  one story per example) and its examples (`demo/*.tsx`, shown as written in the code box).
- `src/design-tokens/`: Customize Theme, Colors, Dark Mode, Font, Layout, Shadow, Motion, Responsive.
- `src/fabi/`: the FABi components and icon pages. `src/template/`: page templates (Dashboard, list, form,
  detail, login, error pages). `src/*.mdx`: Introduction, Getting Started, Design Principles.
- `src/docs-kit/`: the docs widgets (token tables, palettes, icon search, Semantic DOM preview) and their texts
  (`locales/`: `vi-ui.json` for widget labels, `token-docs.json` for token descriptions).
- `.storybook/`: `preview.tsx` (every story and page renders inside `FabiProvider`; Brand, Mode, Language and
  Viewport toolbars), `main.ts` (`@fabi/ui` resolves to `packages/fabi-ui`, one copy of React and the component
  packages), `manager.ts` + `labels.ts` (sidebar, tab title), `mockApi.ts` (the examples' data calls answered in
  the page), `docs.css`.
- `public/`: logo, favicon and the sample images of the examples (`mock-assets/`, referenced relatively so the
  site works under `/travis/`).
- `scripts/`: `check-names.mjs`, `test-a11y.mjs`.
- `NOTICE.md`: third-party licences.

The docs pages are maintained by hand: edit the stories, examples and `src/docs-kit/locales/` directly.

## Accessibility

`npm run test:a11y -- all` and `npm run test:a11y -- all dark` must pass for the five brands.
`scripts/test-a11y.mjs` sets `VITE_A11Y_STRICT=1` (preview.tsx: a11y `test: 'error'`), `VITE_BRAND=<key>` (starting
brand, else `DEFAULT_BRAND`) and `VITE_MODE=light|dark` (starting mode, default light); extra arguments go to
vitest, with `{brand}` / `{mode}` replaced (`--outputFile=a11y-{brand}-{mode}.json`). Fixes live in the package
(theme tokens, `styles.css`, the DOM patches installed by `FabiProvider`). Story-level exceptions carry their
reason next to them.

In Dark the story canvas, the docs pages and the Design Tokens example boxes take the dark container surface and
text colour (`docs.css` under `html[data-fabi-mode=dark]`, variables computed in `preview.tsx`), so demos and axe
see the surface the components are designed for.

## Docs language (VN / EN)

The **Language** toolbar (EN / VN, default EN; `VITE_LOCALE=vi` starts in Vietnamese) switches the docs. One
language per mode, never mixed:

- **Follows the language:** page titles (H1), headings, table header rows, prose, notes, example descriptions, the
  Controls table on docs pages, widget labels and messages, token descriptions, sidebar groups and docs page names,
  the "Docs" entry, the browser tab title, the table of contents' screen-reader title, `lang` of the page.
- **English in both:** code (blocks, inline code, comments), component / prop / token / CSS variable names, prop
  types and default values, example titles (= story names), the text the components draw (component locale),
  demo content, proper names (palette names such as Geek Blue), and the kept terms API, Semantic DOM, Design
  Token(s), Seed / Map / Alias Token, Props, Ref, Hooks, Interface, Content Security Policy, Playground.
- **Storybook's own UI** stays English (Show code / Copy code under examples, the Controls panel in story view,
  toolbar titles, search); Storybook marks it `lang="en"`.

How it works:

- `.storybook/locale.tsx`: `LocaleProvider`, `useDocsLocale()`, and `<Vi>` / `<En>` / `<Lang>` for MDX. The
  story decorator and `BrandDocsContainer` (`.storybook/preview.tsx`) provide it; on docs pages only the docs
  container writes `<html lang>`.
- Component pages hold both languages and render one; code blocks are written once. In-page links follow the
  headings of each language.
- `.storybook/docsRenderer.tsx`: a toolbar change re-renders a docs page in place. `useLocaleDocsContext` in
  `preview.tsx` gives the table of contents its title and options per language and sets `lang` on the docs content.
- Widgets (`src/docs-kit`): `hooks/useLocale.ts` overlays `locales/vi-ui.json` on the English strings;
  `useUiText()` gives one string (`t('Copied: {value}', { value })`); `theme/builtins/versionToken.ts` reads
  `locales/token-docs.json`.
- Sidebar and page titles: `.storybook/labels.ts`. MDX pages: inside `<Vi>` / `<En>`.

## Licence

MIT. Third-party notices: `NOTICE.md`.
