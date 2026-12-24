// Copie l'éditeur du blog (Sveltia CMS) dans le site : aucune dépendance à un CDN.
import { copyFileSync } from 'node:fs';
copyFileSync('node_modules/@sveltia/cms/dist/sveltia-cms.js', 'public/admin/sveltia-cms.js');
