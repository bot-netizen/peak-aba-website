import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// PREVIEW=github builds the test copy for GitHub Pages, which lives in a
// sub-folder (bot-netizen.github.io/peak-aba-website/). The real site is
// built without it and served from the domain root.
const preview = process.env.PREVIEW === 'github';
const base = preview ? '/peak-aba-website' : undefined;

// Pages link with root paths like href="/services/". For the sub-folder
// copy, add the folder to every root path in the built HTML.
function prefixRootLinks(prefix) {
  return {
    name: 'prefix-root-links',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        const root = fileURLToPath(dir);
        const walk = async (d) => {
          for (const e of await readdir(d, { withFileTypes: true })) {
            const p = join(d, e.name);
            if (e.isDirectory()) await walk(p);
            else if (e.name.endsWith('.html')) {
              const html = await readFile(p, 'utf8');
              const out = html.replace(
                /(\s(?:href|src|action)=")\/(?!\/|peak-aba-website\/)/g,
                `$1${prefix}/`,
              );
              await writeFile(p, out);
            }
          }
        };
        await walk(root);
      },
    },
  };
}

export default defineConfig({
  site: preview ? 'https://bot-netizen.github.io' : 'https://www.peakabaservices.com',
  base,
  trailingSlash: 'always',
  integrations: preview ? [prefixRootLinks(base)] : [sitemap()],
});
