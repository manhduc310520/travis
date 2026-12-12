# @fabi/ui

The FABi CMS Design System for React: about 70 components with the FABi theme (brand colours, Be Vietnam Pro,
radius), the `fabi-` class prefix, the FABi icon set, page building blocks and accessibility fixes (WCAG AA).
Every component, its props and its examples are documented on the Storybook site:
https://manhduc310520.github.io/travis/

## Install

`@fabi/ui` is published to GitHub Packages as `@manhduc310520/fabi-ui` (GitHub only takes packages scoped to the
repository owner). Install it under its usual name with an npm alias, so every import stays `@fabi/ui`. Once per
machine, put a GitHub token (classic) with `read:packages` in `GITHUB_PACKAGES_TOKEN` and add this `.npmrc` at the
app root (it holds only the variable's name, so it can be committed):

```ini
@manhduc310520:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${GITHUB_PACKAGES_TOKEN}
```

```bash
npm install @fabi/ui@npm:@manhduc310520/fabi-ui
# or from a packed file (npm pack in packages/fabi-ui)
npm install ./fabi-ui-0.4.0.tgz
```

Peer dependencies: `react` and `react-dom` 18 or newer. Everything else (components, icons, charts…) comes with
`@fabi/ui` as its own dependencies; do not add a second copy of those packages to the app (two copies would not
share the theme).

## Set up (once, at the app root)

```tsx
import { FabiProvider } from '@fabi/ui'
import '@fabi/ui/font.css'   // Be Vietnam Pro 400 / 500 / 600 / 700 (Google Fonts)
import '@fabi/ui/styles.css' // contrast fixes the theme tokens cannot express

export function App() {
  return (
    <FabiProvider brand="geekblue">
      <Routes />
    </FabiProvider>
  )
}
```

`FabiProvider` renders `ConfigProvider` and accepts every `ConfigProvider` prop, plus:

| Prop | Default | |
| --- | --- | --- |
| `brand` | `'geekblue'` | `'geekblue'` · `'cyan'` · `'volcano'` · `'purple'` · `'magenta'` |
| `mode` | `'light'` | `'light'` · `'dark'` (the dark algorithm with the brand colour) |
| `a11yFixes` | `true` | installs the runtime DOM patches below on mount |
| `componentIcons` | `true` | FABi icons inside the components (see [Icons inside components](#icons-inside-components)); `false` keeps the built-in ones |
| `theme` | | deep-merged over the FABi theme (`token` and each `components` entry merge; `algorithm` adds to the mode's, e.g. `compactAlgorithm`; other keys replace) |

It also calls `ConfigProvider.config()`, so static calls (`message.success()`, `notification.open()`,
`Modal.confirm()`) get the same prefix, theme (and mode) and locale. Prefer `App.useApp()` in new code.

Other exports: `fabiTheme(brand, mode?)` (the `ThemeConfig`), `BRANDS`, `DEFAULT_BRAND`, `BrandKey`,
`MODES`, `DEFAULT_MODE`, `FabiMode`, `FABI_MODE_ATTR` (`'data-fabi-mode'`), `FONT_FAMILY`, `FONT_WEIGHT_MEDIUM` (500),
`FABI_PREFIX` (`'fabi'`), `FABI_ICON_PREFIX` (`'fabi-icon'`), `mergeTheme`, `installA11yFixes(options?)`.

```tsx
<FabiProvider brand="cyan" theme={{ token: { borderRadius: 4 }, components: { Button: { controlHeight: 36 } } }}>
```

## Dark mode

```tsx
<FabiProvider brand="geekblue" mode="dark">…</FabiProvider>
```

Dark is the `darkAlgorithm` driven by the same brand colour. Font, radius and weights are the same as in
Light. The primary / info tints come from the dark palette of the brand hue (as in Light, where they come from
the brand palette). Your app sets the page background: use the theme's `colorBgLayout` / `colorBgContainer`
(`theme.useToken()`). Without a body background the page is still dark (`color-scheme: dark`), but axe and
similar tools measure Dark text against white and report false contrast failures.

Accessibility (WCAG AA): on the dark surfaces no colour carries both white text and text of its own at 4.5:1,
so fills and text are split. Fills (primary Button, Checkbox, Switch, Badge…) keep the dark algorithm's brand colour;
brand-coloured text (`colorPrimaryText`, selected Tabs / Menu / Pagination / Anchor items, outlined /
text / link Buttons, checked Radio buttons, Steps, Calendar) uses step 8 of the brand's dark palette (step 9 where
it sits on a hover tint: the selected Dropdown item, a submenu title with a selected child; a selected Table row
uses one tint step lower). Links (`colorLink`: `<a>`, `type="link"` Buttons, `Typography.Link`) are a
separate, muted shade: `colorLink` is a seed, so it is seeded with step 9 and the dark algorithm turns it into
e.g. `#92a7d6` for Geek Blue. Error text comes from the seed red-4 (dark algorithm output `#dc6966`);
white-text fills of error / success / warning (Badge count, danger Button, hovered danger menu items, solid Tags)
use a darker step. Where white text on the lighter hover fill is under 4.5:1 (Geek Blue), hover / active go
one / two steps darker, as in Light. Colours are palette steps or dark algorithm output, except
secondary-level text: tertiary / description / placeholder / quaternary (and disabled) text use Light's opacities
(.6 / .56 of white) instead of the default .45 / .25, and ghost Buttons use white. Details in `src/theme.ts`.

The outermost `FabiProvider` sets `data-fabi-mode="light|dark"` on `<html>`. The Light-only contrast rules of
`styles.css` (preset Tag text, outlined / text / link Button colours) skip `[data-fabi-mode="dark"]` and
everything inside it, and its Dark rules apply only there (it also sets `color-scheme: dark` there, so native
controls, scrollbars and CSS `light-dark()` follow the mode). Only the outermost provider sets the attribute
and the global config of the static APIs (`message`, `notification`, `Modal.confirm`), so a nested provider
never restyles the whole app. For an area in the other mode (nested `<FabiProvider mode="dark">` in a light
page, or `mode="light"` in a dark one), put `data-fabi-mode` with the area's mode on its element, render its
popups inside it with `getPopupContainer`, and use the hook APIs (`App.useApp()`, `message.useMessage()`)
there instead of the static ones.

A nested `FabiProvider` starts from its own FABi theme (`theme.inherit: false` unless you pass `inherit: true`),
so the outer mode's component tokens do not leak in. The mode colours (tints, text shades, placeholder,
status backgrounds) are applied by FABi's own algorithms, not by theme tokens, so they also follow a plain
nested `ConfigProvider` that switches the algorithm: `theme.defaultAlgorithm` / `theme.darkAlgorithm`
imported from `@fabi/ui` ARE FABi's (`fabiLightAlgorithm` / `fabiDarkAlgorithm`, also exported by name).
The unmodified dark algorithm of the underlying package gives the default dark colours (placeholder .25, under 4.5:1);
always import `theme` from `@fabi/ui`.

Accessibility: Light and Dark both pass the strict axe run for the five brands (`npm run test:a11y -- all dark`).
axe checks the static state only; the hover / keyboard-active states listed above were checked by computing
their contrast.

## Vietnamese

The default locale is English. Pass a locale and set dayjs (install `dayjs` in the app):

```tsx
import viVN from '@fabi/ui/locale/vi_VN'
import dayjs from 'dayjs'
import 'dayjs/locale/vi'

dayjs.locale('vi')

<FabiProvider locale={viVN}>…</FabiProvider>
```

Every locale is available as `@fabi/ui/locale/<name>` (`en_US`, `vi_VN`, `ja_JP`, …).

## Entry points

| Import | What it has |
| --- | --- |
| `@fabi/ui` | the components, `FabiProvider`, `theme`, the page building blocks and formats |
| `@fabi/ui/fabi-icons` | the FABi icon set (below) |
| `@fabi/ui/icons` | the general icon set (`SearchOutlined`, `DeleteOutlined`…), used by the examples |
| `@fabi/ui/charts` | statistical charts (Column, Area, Line, Pie, Tiny…) |
| `@fabi/ui/locale/<name>` | component texts per language (`vi_VN`, `en_US`…) |
| `@fabi/ui/colors` | the palettes and `generate()` |
| `@fabi/ui/style` | `createStyles` and the other CSS-in-JS helpers |
| `@fabi/ui/cssinjs` | the style engine (`StyleProvider`, server rendering) |
| `@fabi/ui/img-crop` | image crop before upload |
| `@fabi/ui/happy-work-theme` | the playful click effect |
| `@fabi/ui/static-style-extract` | style extraction for static pages |
| `@fabi/ui/es/<path>` | a few internal modules the examples use (list below) |

`@fabi/ui/es/*` paths: `_util/aria-data-attrs`, `badge/Ribbon`, `checkbox`, `date-picker/locale/en_US`,
`input/TextArea`, `locale/en_US`, `masonry/MasonryItem`, `menu/interface`, `message/interface`,
`modal/confirm`, `notification/interface`, `select`, `table/interface`, `transfer/interface`.
Need another one? Add it to `ES_PATHS` in `scripts/gen-stubs.mjs` and rebuild.

## Icons (`@fabi/ui/fabi-icons`)

The FABi CMS icon set from the design: 1,174 line and 1,187 solid icons on a 24 × 24 grid. Every name has
both styles except `compact-01` (line only) and 14 `*-alt` icons (solid only). Use the line icon by
default and its solid twin for the selected state (e.g. the selected Menu item).

```tsx
import { Home03Line, Home03Solid } from '@fabi/ui/fabi-icons'

<Menu items={[{ key: 'home', label: 'Trang chủ', icon: selected ? <Home03Solid /> : <Home03Line /> }]} />
<Button icon={<Home03Line />} aria-label="Trang chủ" />
```

- Names: the design's name in PascalCase plus the style: `home-03-line` → `Home03Line`, `home-03` → `Home03Solid`.
- Each icon renders like the icons of `@fabi/ui/icons` (span with the `fabi-icon` class, 1em, `currentColor`), so
  it fits every `icon` prop. Props: `size`, `title` (accessible name; without it the icon is
  decorative), `spin`, and any span attribute.
- One module with pure annotations: bundlers keep only the icons you import.
- The Storybook page Components / General / FABi Icons lists every icon (search, line / solid, copy import).
- Update from the design: `npm run icons:fetch -- --file <file key> --line <section id> --solid <section id>`
  (with `FIGMA_ACCESS_TOKEN`), then `npm run icons:gen` and `npm run build`. The SVGs and the catalog
  live in `icons/`; `src/fabi-icons.ts` is generated, never edited by hand.

### Icons inside components

`FabiProvider` passes FABi icons to the `ConfigProvider` component props, so the icons the components draw
themselves use the FABi set. Your own props win: `select={{ variant: 'filled' }}` keeps the FABi arrow, `select={{ suffixIcon }}`
or a `suffixIcon` on one Select replaces it; `componentIcons={false}` turns it all off. The icons come from
`src/fabi-icons-provider.ts` (generated, `PROVIDER_ICONS` in `scripts/gen-fabi-icons.mjs`), so the main entry
does not load the whole set.

| Component | built-in icon → FABi icon |
| --- | --- |
| Select, Cascader | arrow `DownOutlined` → `ChevronDownLine`, clear `CloseCircleFilled` → `XCircleSolid`, tag remove `CloseOutlined` → `XCloseLine`, loading → `Loading02Line` (spin); Cascader also expand `RightOutlined` → `ChevronRightLine` (`ChevronLeftLine` in RTL), search → `SearchMdLine` |
| DatePicker, TimePicker | `CalendarOutlined` / `ClockCircleOutlined` → `CalendarLine` / `ClockLine` (Form.Item validation icon kept), clear → `XCircleSolid`, RangePicker separator `SwapRightOutlined` → `ArrowRightLine` |
| Input.Password, Input.Search | `EyeOutlined` / `EyeInvisibleOutlined` → `EyeLine` / `EyeOffLine`; search button `SearchOutlined` → `SearchMdLine` |
| Alert, Modal (confirm, `Modal.info()`…) | success / info / warning / error → `CheckCircleSolid` / `InfoCircleSolid` / `AlertCircleSolid` / `XCircleSolid`; close → `XCloseLine` |
| Drawer, Notification, Tour, Image preview, FloatButton.Group | close `CloseOutlined` → `XCloseLine` |
| FloatButton.BackTop | `VerticalAlignTopOutlined` → `AlignTop01Line` |
| Tabs (editable card) | remove → `XCloseLine`, add `PlusOutlined` → `PlusLine` |
| Collapse, Menu (submenu arrow) | `RightOutlined` / the CSS arrow → `ChevronRightLine` / `ChevronDownLine`, turned like the built-in ones (Menu needs `@fabi/ui/styles.css`) |
| Breadcrumb dropdown, Transfer selections | `DownOutlined` → `ChevronDownLine` |
| Button `loading`, Form label `tooltip` | `LoadingOutlined` → `Loading02Line` (spin), `QuestionCircleOutlined` → `HelpCircleLine` |

Icon-only buttons that the components name through their icon (Alert close, Input.Search button, a loading icon-only Button,
BackTop) get the name in the app's language ("Đóng" / "Close", "Tìm kiếm" / "Search", "Đang tải" / "Loading",
"Lên đầu trang" / "Back to top").

`ConfigProvider` has no setting for the rest, so they keep the built-in icons; pass them per component if
a screen needs it:

- TreeSelect arrow / clear (TreeSelect ignores the `select` settings) and Tree / TreeSelect switchers: `suffixIcon`, `switcherIcon`.
- Select: the search icon while an open Select is searchable and the selected-option check of `mode="multiple"`
  (a setting would turn search on, or add a check to single Selects too): `suffixIcon`, `menuItemSelectedIcon`.
- Input, TextArea, Mentions clear icon (the setting would turn `allowClear` on everywhere): `allowClear={{ clearIcon }}`.
- Tag close (the setting would make every Tag closable): `closeIcon`. Tabs overflow `…` (the setting would beat a
  Tabs `moreIcon` prop): `more={{ icon }}`.
- Pagination arrows, Table sorter / filter, InputNumber arrows, Upload list, Message / Notification / Result /
  Popconfirm status icons, Steps, Progress, Rate, Typography copy / edit, Image preview toolbar, Transfer arrows:
  their own props (`prevIcon`, `sortIcon`, `controls`, `iconRender`, `icon`…).
- Table expand button and the Spin indicator are drawn with CSS, not icons.
- `closable={{ closeIcon: true }}` asks for the built-in default close icon.

## Page building blocks

- `PageHeader`: breadcrumb, back, title (the page h1), tags, description, actions (one primary).
- `FilterBar`: the filter row above a list; pass your fields as children, `onReset` + `active` show "Xoá bộ lọc".
- `StatisticCard`, `SearchModal`: see their Storybook pages.
- Formats (vi-VN): `formatMoney(9615933)` → "9.615.933 ₫", `formatNumber`, `formatPercent(12.5)` → "12,5%",
  `formatDate` → "02/11/2026", `formatDateTime`; `DATE_FORMAT` for DatePicker `format`.

Page templates (Dashboard, list, form, detail, login, error pages) are in Storybook under **Template**.
Changes per version: `CHANGELOG.md`.

## Class names and CSS variables

Every class and CSS variable uses the `fabi` prefix: `.fabi-btn`, `.fabi-table`, `.fabi-icon`, `.fabi-icon-search`,
`--fabi-color-primary`… Prefer theme tokens (`theme.token` / `theme.components`) over CSS overrides.

One marker class on the Checkbox / Radio box keeps another prefix: it only marks the element for the click wave
effect and carries no styles. Do not target it in CSS.

## Accessibility patches

Some markup the components render themselves fails axe checks. `@fabi/ui` patches it; each patch
should be **removed once the markup is fixed** (check on every dependency upgrade).

Runtime DOM patches (`installA11yFixes`, on by default through `FabiProvider`; a `MutationObserver`
re-applies them as the components render):

| Component | What it fixes | axe rule |
| --- | --- | --- |
| Transfer | names the select-all / item checkboxes and the search box | `label` |
| Calendar | names the header year / month selects | `label` |
| Select, AutoComplete | gives the popup listbox the name of its combobox | `aria-input-field-name` |
| Skeleton | hides the placeholder (empty headings) from assistive tech | `empty-heading` |
| Table | adds hidden text to empty header cells (expand / drag / action columns) | `empty-table-header` |
| Tabs | moves `role="tablist"` to the element that holds only the tabs | `aria-required-children` |
| ColorPicker | removes Form.Item's `aria-required` from the trigger (a plain div) | `aria-allowed-attr` |
| Progress (inside Upload) | names progress bars the component renders itself | `aria-progressbar-name` |
| Table, Transfer, Calendar, List | makes scroll containers with nothing focusable keyboard-focusable | `scrollable-region-focusable` |
| Icon (custom `component`) | names `role="img"` icons after their class, else hides them | `role-img-alt` |
| Input, TextArea, InputNumber | last resort: names unlabelled inputs from placeholder / name / role. Still label your fields. | `label` |

CSS patches (`@fabi/ui/styles.css`; palette steps only):

| Component | What it fixes | axe rule |
| --- | --- | --- |
| Tag (preset colours) | darker text for cyan, green, lime, gold, yellow, orange, volcano | `color-contrast` |
| Tag (solid) | darker backgrounds so white text reaches 4.5:1 | `color-contrast` |
| Badge.Ribbon | darker backgrounds for pink, magenta, red, cyan, green, volcano, blue, orange, gold, lime | `color-contrast` |
| Button (`color` + variant) | darker text / borders / solid backgrounds for palette colours | `color-contrast` |
| Button (`loading`) | keeps full opacity (the default fades it to 65%) | `color-contrast` |
| Links in Form text | underlines links inside running text | `link-in-text-block` |

Theme tokens (`fabiTheme`; part of the brand, not temporary): secondary / description text,
placeholder, quaternary and disabled text, error / success / warning colours, Calendar out-of-month
dates and the Switch "off" track are darkened to reach 4.5:1 (`color-contrast`). Primary hover /
active use darker palette steps so white text stays readable on every brand.

Brand primaries (palette step): Geek Blue 7, Golden Purple 6, Cyan 8, Magenta 7, Volcano 8. The primary
is also text on its own lightest tint (selected Menu item, Calendar today, filled Button, Tag, Steps
panel), so it reaches 4.5:1 on white text **and** on palette step 1. The primary / info tints (steps
1–4) and text shades (steps 8–10) come from the brand palette itself: the default algorithm would derive
greyish tints from a primary darker than step 6. All five brands pass the strict axe run (`npm run test:a11y -- all`
in the Storybook repo, 882 stories each, 2026-10-01).

## License

MIT. See [NOTICE.md](NOTICE.md) for the open-source packages it depends on and their copyright lines.
