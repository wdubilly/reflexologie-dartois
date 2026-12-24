// Copie l'éditeur du blog (Sveltia CMS) dans le site, à la version fixée par package-lock.json.
import { copyFileSync } from 'node:fs';
copyFileSync('node_modules/@sveltia/cms/dist/sveltia-cms.js', 'public/admin/sveltia-cms.js');
