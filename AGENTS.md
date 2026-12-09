# Textmoji

Textmoji generates custom text emoji images in the browser: pick text, a font and colors, and it draws them on a canvas you can download. It's an Astro site deployed to Cloudflare.

## Known gotchas

- **Don't read env files**: `.env*` and `.dev.vars` hold secrets, and `.claude/settings.json` denies reading them. To find out which variables exist, read the code that uses them, not the files.
- **Astro sessions are off** (`session: false` in `astro.config.mjs`), because the Cloudflare adapter's `SESSION` KV binding stops Workers Previews from deploying. To use sessions, turn them back on and give previews their own KV namespace under `previews` in `wrangler.jsonc`.

## Astroflare

This site was made from the [Astroflare](https://github.com/tylermercer/astro-cloudflare-starter) template. `astroflare.json` records which of the template's upgrade recipes the site has.

- **To bring in features added to Astroflare since:** follow `upgrades/README.md` in the template repo.
- **To remove a feature that came from Astroflare:** follow "Removing a feature" in that same file, and mark the feature's recipe `declined` in `astroflare.json` so a later upgrade doesn't add it back.
