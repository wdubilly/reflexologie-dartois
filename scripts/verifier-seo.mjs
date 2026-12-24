// Contrôle SEO du site construit. Signale les défauts sans bloquer la mise en ligne.
import { readdirSync, readFileSync, existsSync } from 'node:fs';
const base = (process.env.BASE_PATH || '').replace(/\/$/, '');
const alertes = [], titres = new Map(), descriptions = new Map();
const pages = readdirSync('dist', { recursive: true }).map(String).filter((f) => f.endsWith('.html') && !f.startsWith('admin'));
const texte = (s) => s.replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&');
const liens = new Map(pages.map((p) => [p, 0]));
for (const f of pages) {
  const h = readFileSync('dist/' + f, 'utf8');
  const dire = (m) => alertes.push(`${f} : ${m}`);
  const t = texte(h.match(/<title>(.*?)<\/title>/s)?.[1] ?? ''), d = texte(h.match(/name="description" content="(.*?)"/s)?.[1] ?? '');
  if (f !== '404.html') {
    if (t.length < 25 || t.length > 65) dire(`titre de ${t.length} caractères`);
    if (d.length < 60 || d.length > 160) dire(`description de ${d.length} caractères`);
    if (titres.has(t)) dire(`même titre que ${titres.get(t)}`); titres.set(t, f);
    if (descriptions.has(d)) dire(`même description que ${descriptions.get(d)}`); descriptions.set(d, f);
  }
  const h1 = (h.match(/<h1[\s>]/g) ?? []).length; if (h1 !== 1) dire(`${h1} titres H1`);
  if (/<img(?![^>]*\balt=)/.test(h)) dire('image sans texte alternatif');
  if (!/rel="canonical"/.test(h)) dire('adresse canonique absente');
  for (const j of h.matchAll(/application\/ld\+json">(.*?)<\/script>/gs)) { try { JSON.parse(j[1]); } catch { dire('données structurées invalides'); } }
  for (const [, l] of new Set([...h.matchAll(/(?:href|src)="(\/[^"#?]*)/g)])) {
    const p = l.slice(base.length + 1), cible = p === '' || p.endsWith('/') ? p + 'index.html' : p;
    if (!l.startsWith(base + '/') || !existsSync('dist/' + cible)) dire(`lien cassé vers ${l}`);
    else if (liens.has(cible) && cible !== f) liens.set(cible, liens.get(cible) + 1);
  }
}
for (const [p, n] of liens) if (!n && p !== '404.html') alertes.push(`${p} : aucune page ne pointe vers elle`);
for (const a of alertes) console.log((process.env.GITHUB_ACTIONS ? '::warning::' : 'À corriger : ') + a);
console.log(`${pages.length} pages contrôlées, ${alertes.length} point(s) à corriger.`);
