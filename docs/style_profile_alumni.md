# Style profile: alumni

Profile for `scss_style_guide.md` (§16). It holds every fact specific to alumni (Vite, React 19 TSX). A rule in the core guide refers here; the core names no file, class, or value of this site. `scripts/check_styles.py --profile <this file>` reads the tables below and compares them to the code (15.7).

*Last reviewed: 2026-12-03. Stack: Vite with Dart Sass (the `sass` package; installing it is enough for `.scss`, no Vite plugin: [Vite docs](https://vite.dev/guide/features)), module system (`@use`, `@forward`, `sass:map`), loaded through `src/styles/main.scss`, imported by `src/App.tsx`. Markup is React 19 TSX and `index.html`. Built-in modules load only with `@use`, and only Dart Sass supports that ([Sass docs](https://sass-lang.com/documentation//modules/math)).*

---

## 0.13 Code outside the styles

Behavior of these is Unknown until read (0.13): `utils/*`.

## 1.1 Layout

```
src/styles/
├── main.scss                 entry: the only file that loads base/, components/, globals/ and pages/ partials
├── utilities/
│   ├── _index.scss           forwards functions, mixins, variables
│   ├── _variables.scss       every token
│   ├── _functions.scss       color(), theme()
│   ├── _mixins.scss          breakpoint(), lift-on-hover
│   ├── _themes.scss          emits the theme custom properties
│   └── _helpers.scss         single-purpose utility classes
├── base/
│   ├── _app-root.scss        React mount point height
│   ├── _base.scss            element defaults, page shell, focus, reduced motion
│   └── _grid.scss            12-column flex grid
├── components/
│   └── _buttons.scss  _buttons-tokens.scss
├── globals/
│   ├── _header.scss  _theme-toggle.scss  _nav.scss
│   └── _page.scss  _footer.scss
└── pages/
    └── _newsletters.scss  _officers.scss
```

## 1.4 Reference site

The reference site is the base site. The `utilities/` and `base/` partials are copies of its files with the differences below. Each copy changes only where this repository needs it.

| Partial | Relation to the base site |
|---|---|
| `utilities/_functions`, `_helpers`, `_index`, `_mixins` | identical |
| `utilities/_variables` | differs: palette group `secondary`; site roles `heading` and `rule`; `$nav-width`, `$banner-height`; no `$prose-*` tokens |
| `utilities/_themes` | identical |
| `base/_base` | identical |
| `base/_app-root` | new here |
| `base/_grid` | identical |
| `globals/*`, `pages/*` | this repository's own partials; the base site has none of them |
| `components/_buttons`, `_buttons-tokens` | `_buttons` is the buttons pack's file; `_buttons-tokens` holds this site's values |
| `main.scss` | differs: loads this repository's partials |
| `_about`, `_projects`, `_prose` | base site only |

The checker does not compare this table; 1.4.3 covers it.

## 2.2 Token reference

| Group | Tokens |
|---|---|
| Palette | `$color-map`: `primary` (`light`, `mild`, `mid`, `dark`), `secondary` (`light`, `mid`, `dark`), `gray` (`light`, `mild`, `mid`, `dark`, `jet`) |
| Site roles | `$site-roles-light`, `$site-roles-dark`  |
| Translucent tones | `$gray-jet-50`, `$gray-mild-20` |
| Breakpoints | `$small-screen` 769px, `$medium-screen` 1024px, `$large-screen` 1366px |
| Font | `$font-family` (serif, the browser's default font, as before the library; Oxygen is not loaded) |
| Spacing | `$space-xs` 5.5px, `$space-sm` 11px, `$space-md` 22px, `$space-lg` 44px |
| Element sizes | `$nav-width` 250px, `$banner-height` 66px |
| Page-shell padding | `$header-height` (0: the header is in the page flow), `$footer-height` (`$banner-height`) |
| Layering | `$button-return-top` (z-index) |
| Motion | `$transition` (`all 0.3s ease-out`) |
| Grid | `$grid-columns` 12, `$grid-gutter` |

## 2.3 Derived values

`$banner-height` is the height of both the header and the footer, and is the top padding of `.nav__items`. The 12px `top` of `.theme-toggle` is (`$banner-height` − 42px toggle height) / 2. `$footer-height` is `$banner-height` + `$space-md` (88px, the original bottom padding) and becomes the bottom padding of `.main-content`; `$header-height` is 0 because the header is not fixed.

## 3.1 Brand elements

`color()` applies to `.header__container`, `.nav__container`, `.footer__container`, anything inside them, the officer card title bars (`secondary` `dark`) and the return-to-top button (`primary` `dark`, the header's color, with a `gray` `light` border).

## 3.2 Roles

| Role | Purpose | Light | Dark |
|---|---|---|---|
| `surface` | Page background | gray-light `#f0f2f3` | gray-jet `#21262b` |
| `text` | Body text | gray-jet `#21262b` | gray-light `#f0f2f3` |
| `text-muted` | Secondary text | gray-mid `#5a6877` | gray-mild `#a9b2bc` |
| `link` | Link text | primary-mild `#415ca7` | primary-light `#8ea2e0` |
| `focus` | Focus outline | primary-mild `#415ca7` | primary-light `#8ea2e0` |
| `border` | Structural lines | gray-mid `#5a6877` | gray-mid `#5a6877` |
| `border-subtle` | Dividers, card and panel borders | gray-mild `#a9b2bc` | gray-dark `#434c56` |
| `border-strong` | Borders that signal state | gray-mid `#5a6877` | gray-mild `#a9b2bc` |
| `fill-strong` | Solid fills (unused here) | gray-jet `#21262b` | gray-mid `#5a6877` |
| `heading` | Page headings (h1, h2) | secondary-dark `#5d2534` | secondary-light `#cd8195` |
| `rule` | Horizontal rules under headings | secondary-light `#cd8195` | secondary-light `#cd8195` |
| `link-hover` | Link text on hover | primary-dark `#334882` | primary-light `#8ea2e0` |

## 3.4 Theme mechanics

An inline script in `index.html`'s `<head>` sets `data-theme` before first paint. The toggle is a component behind one flag: `THEME_TOGGLE` in `utils/theme.ts` (and `TOGGLE` in the `index.html` script) is `false`, so the site shows only in `DEFAULT_THEME` (`light`, the site's original colors) and `Global.tsx` does not render `ThemeToggle.tsx`. With the flag `true` the component flips `data-theme` through `utils/theme.ts` and saves the choice. `index.html` and `utils/theme.ts` hard-code the same `localStorage` key (`theme`), flag and default.

## 3.5 Contrast

**3.5.1** Each role meets its threshold against `surface` in both themes, except the exempt roles below:

| Role | Required | Light | Dark |
|---|---|---|---|
| `text`, `text-muted`, `link` | 4.5 | 13.58, 5.08, 5.64 | 13.58, 7.10, 6.10 |
| `heading`, `link-hover` | 4.5 | 10.51, 7.82 | 5.21, 6.10 |
| `focus`, `border-strong`, `fill-strong` | 3 | 5.64, 5.08, 13.58 | 6.10, 7.10, **2.67** |
| `rule` | 3 | **2.61** | 5.21 |
| `border`, `border-subtle` | none (structural) | 5.08, 1.91 | 2.67, 1.75 |

Light text on the brand bar (`#f0f2f3` on `#334882`) is 7.82:1; on the officer card title bar (`#f0f2f3` on `#5d2534`) 10.51:1; on the nav hover fill (`#f0f2f3` on `#415ca7`) 5.64:1.

Exempt roles, listed in §15.9: dark `fill-strong` (2.67:1 against `surface`) and light `rule` (2.61:1, the original rule color `#cd8195`, 3.6.6). No rule uses `fill-strong`; the rule is decorative and sits under a heading.

## 3.6 Color audit exceptions

| Selector and property | Reason |
|---|---|
| `.main__container { background }` | The element is `.main-container`; it keeps `#f0f2f3` (`surface`). |
| `a.button { background }` | The button pack declares the same color as `.button { background-color }` from the tokens file. |
| `a.button { border }` | The button pack declares the same color as `.button { border }` from the tokens file. |
| `a.button:not(.disabled):hover { background }` | The button pack declares the same color as `.button { background-color }` from the tokens file. |

## 3.6 Color remap

Each row is an original color the new stylesheet holds as another value; the audit reads the original as the new value.

| Original | New | Reason |
|---|---|---|
| `#f5f5f5` | `#f0f2f3` | `gray` `light` of the gray palette the sites share (owner, 2026-12-14). |
| `#bdbdbd` | `#a9b2bc` | `gray` `mild` of the gray palette the sites share (owner, 2026-12-14). |
| `#616161` | `#5a6877` | `gray` `mid` of the gray palette the sites share (owner, 2026-12-14). |
| `#424242` | `#434c56` | `gray` `dark` of the gray palette the sites share (owner, 2026-12-14). |
| `#212121` | `#21262b` | `gray` `jet` of the gray palette the sites share (owner, 2026-12-14). |

## 4.3 Image mixins

None.

## 5.4 Cascade order

None. No rule wins by load order.

## 7.1 Rows outside the grid

None.

## 7.2 Mount point

The React mount point is `#root` in `index.html`; it carries the class `.app-root`, which has `height: 100%`. A style for `#root` goes on `.app-root` (5.1.2).

## 8.1 Coupled sub-blocks

None.

## 8.2 Hover and transitions

None.

## 9.1 Heading exceptions

`.main__content--centered h1, h2` set their own alignment and margins.

## 9.2 Long-form content

None. A scoped long-form block, with its tokens, is added under §1.1, §2.2 and §12.3 of this profile in the same change that first needs it.

## 11.5 Control sizes

The theme toggle is 42px; the nav toggle is 28px by 24px; `a.button` is 40px tall (16px line height, 11px padding and a 1px border on each side); the nav rows are 44px tall; the return-to-top button is a 44px circle.

## 11.7 Status text

None. No component conveys status.

## 11.8 Expanding regions and tabs

The nav (`.nav__container`) expands below `$small-screen`: the checkbox in `.header__nav-toggle` sets `isNavOpen` in `Layout.tsx`, which `Global.tsx` turns into `.nav__visible`. At `$small-screen` and above it is always open.

## 12.1 Layout components and generated rule

The layout component is `Layout` (`Layout.tsx`); `Header`, `Nav` and `Footer` are in `Global.tsx`. There is no page-section component and no generated rule. Class names in `index.html` count as markup uses.

## 12.2 Script-affected selectors

| Selector | Set by | On | Styled in |
|---|---|---|---|
| `[data-theme]` on `<html>` | `index.html` inline script; `ThemeToggle.tsx` | `<html>` | `utilities/_themes.scss`, `globals/_theme-toggle.scss` |
| `.nav__visible` | `Global.tsx` | `.nav__container` | `globals/_nav.scss` |
| `:checked` on the nav toggle input | the user; `Global.tsx` | `.header__nav-toggle input` | `globals/_header.scss` |
| `.button--primary` | none; the buttons pack ships it | none | `_buttons.scss` |
| `.button--secondary` | none; the buttons pack ships it | none | `_buttons.scss` |
| `.button--gray` | none; the buttons pack ships it | none | `_buttons.scss` |

Exempt from the `is-` prefix (4.1.2): `.nav__visible`, `.button--primary`, `.button--secondary`, `.button--gray`.

## 12.3 Components and hooks

| Partial | Classes | Appearance |
|---|---|---|
| `_header` | `.header__container`, `.header__nav-toggle`, `.nav-icon` | Brand bar |
| `_theme-toggle` | `.theme-toggle`, `.theme-toggle__icon`, `--moon`, `--sun` | Brand bar |
| `_nav` | `.nav__container`, `.nav__items` | Brand bar |
| `_page` | `.main-content`, `.main__content--centered`, `.content--center`, `.not-found`, `.bold`, `.responsive`, `.one-third`, `.two-third`, `.button`, `.disabled` | Themed |
| `_footer` | `.footer__container` | Brand bar |
| `_buttons` | `.button`, `.button--primary`, `.button--secondary`, `.button--gray`, `.button__return-top`, `.is-visible` | Brand fills |
| `_newsletters` | `.newsletter__container`, `.newsletter__button--main`, `.newsletter__button--fall`, `.newsletter__button--spring` | Themed |
| `_officers` | `.card__container`, `.card__officer`, `.card__board`, `.card__officer--title`, `.card__officer--name`, `.card__officer--phone`, `.card__officer--email`, `.card__board--name`, `.card__board--phone`, `.card__board--email` | Themed; title bars brand |
| `_grid` | `.flex-content`, `.flex__small--N`, `.flex__large--N`, `.flex__wide--N` | Layout only |
| `_base` | element rules, `.main-container`, `.main-content`, `.skip-link` | Themed |
| `_app-root` | `.app-root` | Layout only |
| `_helpers` | `.mobile-only`, `.hide-on-mobile`, `.hide-on-mobile__inline`, `.hide`, `.center`, `.marg-{side}-0`, `.pad-{side}-0` | None |

## 12.4 Runtime class names

Applies (React). Classes are set with `className`. A state-dependent class is a conditional between complete strings (`visible ? 'button__return-top is-visible' : 'button__return-top'`).

## 15.9 Checker settings

| Key | Value |
|---|---|
| `stack` | React 19 TSX; Vite; Dart Sass |
| `markup extensions` | `.tsx`, `.ts`, `.html` |
| `markup roots` | `.`, `../index.html` |
| `theme key files` | `../index.html`, `utils/theme.ts` |
| `exempt roles` | `dark:fill-strong`, `light:rule` |
| `!important files` | `base/_base.scss`, `utilities/_helpers.scss`, `globals/_page.scss`, `pages/_officers.scss` |

`theme key files`: the first file reads the key with `getItem('<key>')`; the second declares `STORAGE_KEY = '<key>'`. Paths are relative to `src/`. Markup roots are relative to `src/`; `.` is `src/` itself, `../index.html` is the file beside it.


---

# References

- Vite CSS and Sass: <https://vite.dev/guide/features>
- Sass interpolation, including custom property values: <https://sass-lang.com/documentation/interpolation/>
- Sass math module: <https://sass-lang.com/documentation//modules/math>
- CSS Color Adjustment Module Level 1 (`color-scheme`): <https://www.w3.org/TR/css-color-adjust-1/>
- WCAG 1.4.3 Contrast (Minimum): <https://w3c.github.io/wcag/understanding/contrast-minimum.html>
- WCAG 1.4.11 Non-text Contrast: <https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html>
- Sass mixed declarations (`mixed-decls`): <https://sass-lang.com/d/mixed-decls>

## 0.18 Layout audit exceptions

| Item | Reason |
|---|---|
| `* { font-family }` | The original set no font family, so the browser's default serif face rendered (computed `"Times New Roman"`); `$font-family: serif` names that default, so the computed string differs and the face does not (0.20). |
| `body a "Latest Newsletter" { font-size } @375-768` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Latest Newsletter" { line-height } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Latest Newsletter" { box } @375-768` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Spring" { font-size } @375-768` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Spring" { line-height } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Fall" { font-size } @375-768` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Fall" { line-height } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Fall" { box } @375-375` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body li "Certification Guidelines" { box } @375-375` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body h2 "2025 Newsletters" { box } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body li "Officers" { box } @375-375` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Spring" #2 { font-size } @375-768` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Spring" #2 { line-height } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Spring" #2 { box } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body li "AAII Mission Statement" { box } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Fall" #2 { font-size } @375-768` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Fall" #2 { line-height } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Fall" #2 { box } @375-375` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body li "AAII Application" { box } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body h2 "2024 Newsletters" { box } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Spring" #3 { font-size } @375-768` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Spring" #3 { line-height } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Fall" #3 { font-size } @375-768` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Fall" #3 { line-height } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body h2 "2023 Newsletters" { box } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Spring" #4 { font-size } @375-768` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Spring" #4 { line-height } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Fall" #4 { font-size } @375-768` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Fall" #4 { line-height } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body h2 "2022 Newsletters" { box } @375-375` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Spring" #5 { font-size } @375-768` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Spring" #5 { line-height } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Fall" #5 { font-size } @375-768` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Fall" #5 { line-height } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body h2 "2021 Newsletters" { box } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Spring" #6 { font-size } @375-768` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Spring" #6 { line-height } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Fall" #6 { font-size } @375-768` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Fall" #6 { line-height } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body h2 "2020 Newsletters" { box } @375-375` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Spring" #7 { font-size } @375-768` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Spring" #7 { line-height } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Fall" #7 { font-size } @375-768` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Fall" #7 { line-height } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body h2 "2019 Newsletters" { box } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Spring" #8 { font-size } @375-768` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Spring" #8 { line-height } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Fall" #8 { font-size } @375-768` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Fall" #8 { line-height } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body h2 "2018 Newsletters" { box } @375-375` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Spring" #9 { font-size } @375-768` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Spring" #9 { line-height } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Fall" #9 { font-size } @375-768` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Fall" #9 { line-height } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body h2 "2017 Newsletters" { box } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Spring" #10 { font-size } @375-768` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Spring" #10 { line-height } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Fall" #10 { font-size } @375-768` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Fall" #10 { line-height } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body h2 "2016 Newsletters" { box } @375-375` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Spring" #11 { font-size } @375-768` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Spring" #11 { line-height } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Fall" #11 { font-size } @375-768` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Fall" #11 { line-height } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body h2 "2015 Newsletters" { box } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Spring" #12 { font-size } @375-768` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Spring" #12 { line-height } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Fall" #12 { font-size } @375-768` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Fall" #12 { line-height } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body h2 "2014 Newsletters" { box } @375-375` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Spring" #13 { font-size } @375-768` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Spring" #13 { line-height } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Fall" #13 { font-size } @375-768` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Fall" #13 { line-height } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body h2 "2013 Newsletters" { box } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Spring" #14 { font-size } @375-768` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Spring" #14 { line-height } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Fall" #14 { font-size } @375-768` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Fall" #14 { line-height } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body h2 "2012 Newsletters" { box } @375-375` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Spring" #15 { font-size } @375-768` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Spring" #15 { line-height } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Fall" #15 { font-size } @375-768` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Fall" #15 { line-height } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body h2 "2011 Newsletters" { box } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Spring" #16 { font-size } @375-768` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Spring" #16 { line-height } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Fall" #16 { font-size } @375-768` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Fall" #16 { line-height } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body h2 "2010 Newsletters" { box } @375-375` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Spring" #17 { font-size } @375-768` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Spring" #17 { line-height } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Fall" #17 { font-size } @375-768` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Fall" #17 { line-height } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body h2 "2009 Newsletters" { box } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Spring" #18 { font-size } @375-768` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Spring" #18 { line-height } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Fall" #18 { font-size } @375-768` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Fall" #18 { line-height } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body h2 "2008 Newsletters" { box } @375-375` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Spring" #19 { font-size } @375-768` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Spring" #19 { line-height } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Fall" #19 { font-size } @375-768` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Fall" #19 { line-height } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body h2 "2007 Newsletters" { box } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Spring" #20 { font-size } @375-768` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Spring" #20 { line-height } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Fall" #20 { font-size } @375-768` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Fall" #20 { line-height } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body h2 "2006 Newsletters" { box } @375-375` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Spring" #21 { font-size } @375-768` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Spring" #21 { line-height } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Fall" #21 { font-size } @375-768` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Fall" #21 { line-height } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body h2 "2005 Newsletters" { box } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Spring" #22 { font-size } @375-768` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Spring" #22 { line-height } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Fall" #22 { font-size } @375-768` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Fall" #22 { line-height } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body h2 "2004 Newsletters" { box } @375-375` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Spring" #23 { font-size } @375-768` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Spring" #23 { line-height } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Fall" #23 { font-size } @375-768` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Fall" #23 { line-height } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body h2 "2003 Newsletters" { box } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Spring" #24 { font-size } @375-768` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Spring" #24 { line-height } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Fall" #24 { font-size } @375-768` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Fall" #24 { line-height } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body h2 "2002 Newsletters" { box } @375-375` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Spring" #25 { font-size } @375-768` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Spring" #25 { line-height } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Fall" #25 { font-size } @375-768` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Fall" #25 { line-height } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body h2 "2001 Newsletters" { box } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Spring" #26 { font-size } @375-768` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Spring" #26 { line-height } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Fall" #26 { font-size } @375-768` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Fall" #26 { line-height } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body h2 "2000 Newsletters" { box } @375-375` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Spring" #27 { font-size } @375-768` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Spring" #27 { line-height } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Fall" #27 { font-size } @375-768` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Fall" #27 { line-height } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body h2 "1999 Newsletters" { box } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Spring" #28 { font-size } @375-768` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Spring" #28 { line-height } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Fall" #28 { font-size } @375-768` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Fall" #28 { line-height } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `#doc { scrollHeight } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "mizmare@aol.com" { line-height } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "cathy.nucera@gmail.com" { line-height } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "dotconn0119@gmail.com" { line-height } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "debp320@gmail.com" { line-height } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "2edithnurse@gmail.com" { line-height } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "silhavey@att.net" { line-height } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "cindyk12964@yahoo.com" { line-height } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "linda_podolak@yahoo.com" { line-height } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "ctrn612@aol.com" { line-height } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "sherriknapprn@gmail.com" { line-height } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "BHSNAA2@gmail.com" { font-size } @375-768` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "BHSNAA2@gmail.com" { line-height } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "BHSNAA2@gmail.com" { margin-right } @375-768` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "BHSNAA2@gmail.com" { margin-left } @375-768` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "BHSNAA2@gmail.com" { box } @375-768` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "erosenberg62@gmail.com" { line-height } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "helenpappano@sbcglobal.net" { line-height } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "pjb9170@yahoo.com" { line-height } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "angersmag@hotmail.com" { line-height } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "ajk62463@aol.com" { line-height } @375-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body li "Bill Statement" { box } @768-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body li "Bylaws" { box } @768-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
| `body a "Spring" #3 { box } @768-1366` | The button pack sets 14px text and a 16px line height on button links below 769px, which shortens the newsletter buttons and moves the content below them. |
