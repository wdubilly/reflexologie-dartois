import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

// SITE_URL et BASE_PATH sont fournis par GitHub Actions ; sans eux, on construit pour le domaine final.
const site = process.env.SITE_URL || 'https://reflexologiedartois.fr';
const base = (process.env.BASE_PATH || '').replace(/\/$/, '');

// Les images ajoutées dans un article sont enregistrées en /images/… : on ajoute le sous-dossier GitHub Pages si besoin.
const cheminsImages = {
  name: 'chemins-images',
  hooks: {
    'astro:build:done': ({ dir }) => {
      const racine = fileURLToPath(dir);
      for (const f of readdirSync(racine, { recursive: true })) {
        if (!String(f).endsWith('.html') || String(f).startsWith('admin')) continue;
        const html = readFileSync(racine + f, 'utf8');
        const sortie = html
          .replaceAll('src="/images/', `src="${base}/images/`)
          // Liens internes écrits dans les articles : /tarifs/ devient /sous-dossier/tarifs/.
          .replace(/href="(\/(?!\/)[^"]*)"/g, (m, l) => (l === base || l.startsWith(base + '/') ? m : `href="${base}${l}"`))
          // Espaces insécables de la typographie française, hors scripts et styles.
          .replace(/<(script|style)[\s\S]*?<\/\1>|>[^<]+/g, (m) => (m[0] === '<' ? m : m.replace(/ ([:;?!»€])/g, '\u00a0$1').replace(/« /g, '«\u00a0')));
        writeFileSync(racine + f, sortie);
      }
    },
  },
};

export default defineConfig({
  site,
  base: base || '/',
  trailingSlash: 'always',
  build: { inlineStylesheets: 'always' },
  integrations: [sitemap({ filter: (p) => !/mentions-legales|politique-de-confidentialite/.test(p) }), cheminsImages],
});
