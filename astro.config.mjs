// @ts-check
import { defineConfig, envField } from 'astro/config';
import { generateRadixColorsSassFunctions } from "./lib/plugins/sass/radix-ui-colors/generateRadixColorsSassCustomFunction";
import { satteri } from '@astrojs/markdown-satteri';
import { markdownOptions } from './src/markdownOptions.ts';
import sitemap from '@astrojs/sitemap';
import isSitemapPage from './src/utils/isSitemapPage.ts';
import devHostname from './src/integrations/devHostname.ts';
import antiLinkrot from './src/integrations/antiLinkrot.ts';
import { isStrictLinkCheckBuild } from './src/utils/buildEnv.ts';

// https://astro.build/config
export default defineConfig({
  // The site's address, which canonical and Open Graph URLs start with.
  site: 'https://textmoji.tylermercer.net',
  env: {
    schema: {
      // The commit being built, logged in the browser console. Set by CI.
      PUBLIC_COMMIT_HASH: envField.string({ context: "client", access: "public", optional: true }),
      // Set by CI when building a pull request's preview deploy (see src/utils/env.ts).
      IS_PR_DEPLOY: envField.boolean({ context: "client", access: "public", default: false }),
      // Set when a coding agent builds the site to check its work.
      CLAUDE_ENV: envField.boolean({ context: "client", access: "public", default: false }),
    },
  },
  integrations: [
    // Writes sitemap-index.xml, which robots.txt links to. Pages kept out of search engines are
    // listed in src/utils/isSitemapPage.ts.
    sitemap({ filter: isSitemapPage }),
    // Fails the build if a page in production's sitemap (fetched from `site`) is now neither in the
    // sitemap nor redirected, so links to it don't break. Must come after sitemap(). CI builds are
    // strict: they fail if production's sitemap can't be read, where local builds only warn.
    antiLinkrot({ strict: isStrictLinkCheckBuild() }),
    // Prints the dev server's address as textmoji.localhost, so this site's cookies and storage
    // don't mix with other projects'.
    devHostname('textmoji'),
  ],
  // The site doesn't use Astro sessions. Without this, the Cloudflare adapter adds a SESSION KV
  // binding, which Workers Previews (`wrangler preview`) can't deploy because previews don't
  // inherit production bindings. Remove it if you start using sessions, and give previews their
  // own KV namespace under `previews` in wrangler.jsonc.
  session: false,
  markdown: {
    // Sätteri, a fast Markdown processor written in Rust. Its options (and any plugins) are in
    // src/markdownOptions.ts.
    processor: satteri(markdownOptions),
  },
  vite: {
    ssr: {
      external: [
        'astro/container',
        'crypto',
        'fs',
        'path',
        'sharp',
        'esbuild',
        'url', // Added for google-font-metadata dependency
      ].flatMap(id => [id, `node:${id}`]),
    },
    css: {
      preprocessorOptions: {
        scss: {
          functions: {
            ...generateRadixColorsSassFunctions
          }
        }
      }
    },
  },
});