// @ts-check
import { defineConfig } from 'astro/config';
import { generateRadixColorsSassFunctions } from "./lib/plugins/sass/radix-ui-colors/generateRadixColorsSassCustomFunction";
import remarkEmdash from './lib/plugins/remark/emdash.js';
import rawFonts from './lib/plugins/vite/rawFonts.js';

// https://astro.build/config
export default defineConfig({
  // The site doesn't use Astro sessions. Without this, the Cloudflare adapter adds a SESSION KV
  // binding, which Workers Previews (`wrangler preview`) can't deploy because previews don't
  // inherit production bindings. Remove it if you start using sessions, and give previews their
  // own KV namespace under `previews` in wrangler.jsonc.
  session: false,
  markdown: {
    remarkPlugins: [remarkEmdash],
  },
  vite: {
    plugins: [rawFonts(['.woff'])],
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