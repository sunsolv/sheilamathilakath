// The sitemap search engines read. New pages in the CMS are added automatically.
import { getContent } from '../lib/content.js';
import { publicPages, pageUrl } from '../lib/pageList.js';

export async function GET({ site }) {
  const { pages } = await getContent();
  const urls = publicPages(pages).map((p) => `  <url><loc>${pageUrl(p, site)}</loc></url>`).join('\n');
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
