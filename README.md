# Textmoji

Make a custom text emoji: type some text, pick a font, colors and a border, and download it as a 128×128 PNG. It all happens in your browser, on a canvas.

**Live at [textmoji.tylermercer.net](https://textmoji.tylermercer.net).**

## Development

You'll need Node (the version in `.nvmrc`) and [pnpm](https://pnpm.io).

```bash
git clone --recurse-submodules git@github.com:tylermercer/textmoji.git
cd textmoji
pnpm install
pnpm dev
```

`lib/` is a git submodule of utilities shared with my other sites; if you cloned without `--recurse-submodules`, run `git submodule update --init`.

Before sending a change, run:

```bash
pnpm check   # type check
pnpm test    # unit tests (Vitest)
pnpm build   # build the site into dist/
```

`AGENTS.md` describes how the project is set up and its conventions, and `DESIGN.md` describes how the site looks.

## Deploys

The site is an Astro site that runs on Cloudflare Workers. GitHub Actions deploys each push to `main` to production, and gives each pull request its own preview deploy, with a link to it in a comment. Both need these repository secrets:

- `CLOUDFLARE_ACCOUNT_ID`: the Cloudflare account's ID.
- `CLOUDFLARE_API_TOKEN`: an API token with **Account > Workers Scripts: Edit** permission.

## Credits

Built by [Tyler Mercer](https://tylermercer.net), from the [Astroflare](https://github.com/tylermercer/astro-cloudflare-starter) template. The fonts come from [Google Fonts](https://fonts.google.com).
