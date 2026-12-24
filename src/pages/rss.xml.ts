import { getCollection } from 'astro:content';
import { u } from '../lib';
const x = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export async function GET({ site }: { site: URL }) {
  const articles = (await getCollection('blog', (a) => !a.data.brouillon)).sort((a, b) => +b.data.date - +a.data.date);
  const lien = (p: string) => new URL(u(p), site).href;
  const items = articles.map((a) => `<item><title>${x(a.data.title)}</title><link>${lien(`/blog/${a.id}/`)}</link><guid>${lien(`/blog/${a.id}/`)}</guid><pubDate>${a.data.date.toUTCString()}</pubDate><description>${x(a.data.description)}</description></item>`).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Réflexologie Dartois</title><link>${lien('/')}</link><description>Le blog du cabinet</description><language>fr</language>${items}</channel></rss>`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
