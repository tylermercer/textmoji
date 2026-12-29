# Design

How the site looks, and why. Coding agents read this before changing the design (see AGENTS.md), so keep it current. The tokens it names are in `src/styles/theme.scss`; the base element styles are in `src/styles/base.scss`.

## Character

A plain, utilitarian tool on one page, in the visual language its sibling sites share (Astroflare, EQ Tools and the personal website): square, flat and typographic. The form and the canvas are the whole site: the page stays quiet so the textmoji, in whatever colors and font the person picks, is the most colorful thing on it.

1. **Corners are square.** Buttons, fields, panels and the pickers' dialogs have no rounding. Only things that are round themselves are, such as the color picker's thumbs and sliders. (The one exception is that picker's format tabs, which its stylesheet rounds with `!important`.) There are no radius tokens.
2. **Surfaces are flat.** No shadows, gradients or blur. Structure comes from spacing, tinted fills and rules: 1px hairlines for borders, 2px accent rules for emphasis.
3. **Print, not app.** Buttons look like printed labels, with no decorative motion.
4. **One accent.** The teal marks what's actionable and what's emphasized. It never fills large areas.

## Color

- **Accent:** the `--primary-*` scale, generated at build time from `THEME_COLOR` (dark teal, `#0b5265`) with Radix's custom palette generator. Use step 9 for solid fills (buttons, accent rules, list markers) and focused fields, 8 for other focus outlines, 11 for links (12 on hover), 12 for headings and 2–3 for tinted backgrounds. Text on step 9 is `--primary-contrast`: white in the light theme and near-black in the dark one, where step 9 is a lighter teal.
- **Neutrals:** the `--gray-*` scale, generated the same way. The page background is `--gray-1`, panels `--gray-2`, text `--gray-12`, secondary text `--gray-11`, hairlines `--gray-a6` and field borders `--gray-a7`.
- **Themes:** light and dark follow the system. Unlike the sibling sites, there's no toggle. Never hard-code a color that doesn't come from a scale.
- **The textmoji's defaults** are mint text (`#56f0c2`) on dark teal (`#0b5265`). The site's icon and `THEME_COLOR` (`src/site.ts`) use the same pair.

## Type

- **Font:** Figtree for all the site's text (from `@fontsource/figtree`, in `Base.astro`), in three weights: 400 for body text and field values, 600 for labels and buttons, 700 for headings. The Open Graph images use it too.
- **Sizes:** the Utopia type scale (`--step--2` to `--step-5`), each with a line height (`--lh-*`). The page's one `<h1>` is `--step-5`. Headings are tightly tracked and balanced, and paragraphs wrap with `text-wrap: pretty`.
- **Links** are underlined, except the home page's heading, which underlines on hover.
- **The textmoji's fonts** are separate: any Google Font, always in bold, loaded at runtime for the canvas and the font picker (see `src/utils/createFontPicker.ts`, and the presets in `src/pages/index.astro`).

## Space and layout

- **Space:** the Utopia space scale (`--space-3xs` to `--space-3xl`). Layout classes (`l-column`, `l-switcher`, `l-cluster-l`/`l-cluster-r`, `l-row`, `l-sidebar`) take their gap from `l-space-*`.
- **Width:** the home page sits in `u-guttered-lg` (90ch, centered), with the form on the left and the preview in a 16rem sidebar on the right (`l-sidebar l-sidebar-r`). On narrow screens, the preview goes below the form. The color and border controls sit side by side in `l-switcher`s and stack on narrow screens.

## Components

- **Form fields:** square and full-width, with a 1px `--gray-a7` border and a 2px `--primary-9` outline on focus; labels above them in semibold. Color fields show the color's hex code and a swatch. They open [jscolorpicker](https://www.jscolorpicker.com/)'s dialog, whose `--cp-*` properties `src/pages/index.astro` sets from the site's scales.
- **Font picker:** a button that looks like the other form fields and names the chosen font, set in that font. It opens [jsfontpicker](https://www.jsfontpicker.com/)'s dialog, whose `--fp-*` properties `FontPicker.astro` sets from the site's scales.
- **Buttons:** `<button>` or `<a role="button">`, a solid, square block of `--primary-9` with semibold text (`--primary-10` on hover). Variants: `btn-secondary`, `btn-contrast`, `btn-danger`, `btn-outline` and `btn-icon`.
- **Panels** (`u-card`): a `--gray-2` fill under a 2px `--primary-9` rule.
- **Lists:** square bullets, with markers in `--primary-9`.
- **Preview:** the 128×128 canvas, centered in a panel, with the download link below it as a button.
- **Icon:** a mint T between top and bottom rules on dark teal (`public/favicon.svg`), a textmoji in the default colors. The home page replaces the favicon with the canvas as it changes.
- **404 page:** the same column, with a small "404" label, the heading, a line of secondary text and a button back to the generator.
- **Open Graph images** (`src/pages/og-images/_og-utils/OgImage.astro`): 1200×630, in the light theme, since an image can't follow the reader's. A 16px rule of `THEME_COLOR` (dark teal) along the top, the wordmark (the icon and site name) at the top left, and the page's title (Figtree bold, dark teal, balanced, smaller the longer it is) and description (`--gray-11`, at most two lines) at the bottom. The home page's shows a large icon instead of the wordmark, since its title is the site's name.
