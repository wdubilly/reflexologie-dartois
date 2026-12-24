import { u } from '../lib';
export const GET = ({ site }: { site: URL }) => new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL(u('/sitemap-index.xml'), site).href}\n`);
