# Design

How the site looks, and why. Coding agents read this before changing the design (see AGENTS.md), so keep it current. The tokens it names are in `src/styles/theme.scss`; the base element styles are in `src/styles/base.scss`.

## Character

A plain, utilitarian tool on one page. The form and the canvas are the whole site: the page stays quiet and neutral so the textmoji, in whatever colors and font the person picks, is the only colorful thing on it.

## Color

- **Neutrals:** the `--gray-*` scale (Radix). The page background is `--gray-1`, text `--gray-12`, labels and secondary text `--gray-11`, and input borders `--gray-7`.
- **Accent:** the `--primary-*` scale, generated at build time from `THEME_COLOR` (dark teal, `#0b5265`) with Radix's custom palette generator, so `--primary-9` is the theme color itself. Links are `--primary-11` (`--primary-12` on hover), buttons `--primary-9` (`--primary-10` on hover) and focus outlines `--primary-8`.
- **Themes:** light only in practice. `theme.scss` has dark values under `.dark` / `.dark-theme`, but nothing sets those classes, and the page doesn't follow the system's dark mode.
- **The textmoji's defaults** are mint text (`#56f0c2`) on dark teal (`#0b5265`). The site's icon and `THEME_COLOR` (`src/site.ts`) use the same pair.

## Type

- **Body:** the system UI font (`--font-body`).
- **Headings:** Figtree (`--font-heading`), bold, the only weight the site loads (from `@fontsource/figtree`, in `Base.astro`), at `--step-4` for the page's one `<h1>`. The Open Graph images use it too.
- **Sizes:** the Utopia type scale (`--step--2` to `--step-5`), each with a line height (`--lh-*`).
- **The textmoji's fonts** are separate: any Google Font, always in bold, loaded at runtime for the canvas and the font picker (see `src/utils/createFontPicker.ts`, and the presets in `src/pages/index.astro`).

## Space and layout

- **Space:** the Utopia space scale (`--space-3xs` to `--space-3xl`). Layout classes (`l-column`, `l-switcher`, `l-cluster-l`/`l-cluster-r`, `l-row`) take their gap from `l-space-*`.
- **Width:** the page sits in `u-guttered` (60ch, centered). The color and border controls sit side by side in `l-switcher`s and stack on narrow screens.

## Components

- **Form fields:** full-width, with a 1px `--gray-7` border and 4px corners; labels above them in `--gray-11`. Color fields are as tall as text inputs, and show the color's hex code and a swatch. They open [jscolorpicker](https://www.jscolorpicker.com/)'s dialog, whose `--cp-*` colors `src/pages/index.astro` sets from the site's scales.
- **Font picker:** a button that looks like the other form fields and names the chosen font, set in that font. It opens [jsfontpicker](https://www.jsfontpicker.com/)'s dialog, whose `--fp-*` colors `FontPicker.astro` sets from the site's scales.
- **Buttons:** `<button>` or `<a role="button">`, a solid block with 4px corners and `--space-xs` padding. Variants: `btn-secondary`, `btn-contrast`, `btn-danger`, `btn-outline` and `btn-icon`.
- **Preview:** the 128×128 canvas, centered, with a 1px white border, and the download link below it.
- **Icon:** a mint T between top and bottom rules on dark teal (`public/favicon.svg`), a textmoji in the default colors. The home page replaces the favicon with the canvas as it changes.
- **404 page:** the same column, with a small "404" label, the heading, a line of secondary text and a button back to the generator.
- **Open Graph images** (`src/pages/og-images/_og-utils/OgImage.astro`): 1200×630, in the light theme, since an image can't follow the reader's. A 16px rule of `THEME_COLOR` (dark teal) along the top, the wordmark (the icon and site name) at the top left, and the page's title (Figtree bold, dark teal, balanced, smaller the longer it is) and description (`--gray-11`, at most two lines) at the bottom. The home page's shows a large icon instead of the wordmark, since its title is the site's name.
