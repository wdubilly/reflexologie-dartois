import infos from './data/infos.json';
const base = import.meta.env.BASE_URL.replace(/\/$/, '');
/** Ajoute le sous-dossier éventuel (GitHub Pages) à un chemin interne. */
export const u = (chemin: string) => (/^(https?:|mailto:|tel:|#)/.test(chemin) ? chemin : base + chemin);
export const tel = 'tel:+33' + infos.telephone.replace(/\s/g, '').slice(1);
export const dateFr = (d: Date) => d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
export { infos };
