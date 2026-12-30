// The full text of the site as one plain-text file for AI assistants. Built from the CMS content.
import { getContent } from '../lib/content.js';
import { publicPages, pageUrl, pageName } from '../lib/pageList.js';

const join = (...parts) => parts.filter(Boolean).join(' ').trim();
const list = (items, line) => (items || []).map(line).filter(Boolean).map((t) => `- ${t}`).join('\n');
const titled = (title, text) => [title, text].filter(Boolean).join(': ');

function sectionText(s, content) {
  const out = [];
  const heading = join(s.heading, s.headingEm);
  if (heading) out.push(`### ${heading}`);
  out.push(s.notice, s.lead, s.text, ...(s.paragraphs || []));
  out.push(list(s.points, (p) => p), list(s.tags, (t) => t), list(s.included, (t) => t));
  out.push(list(s.items, (i) => (i.value ? join(i.value, i.label) : titled(i.title || i.label, join(i.note, i.text, i.quote)))));
  out.push(list(s.cards, (c) => titled(c.title, c.text)));
  out.push(list(s.columns, (c) => titled(c.title, (c.items || c.tags || []).join(', '))));
  out.push(list(s.prices, (p) => titled(p.amount, p.label)), s.editionTitle, s.editionNote);
  if (s._type === 'quiz') out.push(list(s.results, (r) => titled(r.title, r.text)));
  if (s._type === 'testimonialsBlock') {
    const quotes = s.quotes?.length ? s.quotes : content.testimonials;
    out.push(quotes.map((q) => `> ${join(q.highlight, q.quote)}\n> — ${q.name}`).join('\n\n'));
  }
  if (s._type === 'booksBlock') {
    out.push(content.books.map((b) => `#### ${join(b.title, b.titleEm)}\n${[b.subtitle, b.summary].filter(Boolean).join('\n\n')}`).join('\n\n'));
  }
  return out.filter(Boolean).join('\n\n');
}

export async function GET({ site }) {
  const content = await getContent();
  const { settings, pages } = content;
  const body = [
    `# ${settings.siteName}`,
    `> ${settings.description}`,
    `Contact: ${settings.email} · Phone and WhatsApp: ${settings.phoneDisplay}`,
    ...publicPages(pages).map((p) => [
      `## ${pageName(p)}`,
      `URL: ${pageUrl(p, site)}`,
      p.description,
      ...p.sections.map((s) => sectionText(s, content)),
    ].filter(Boolean).join('\n\n')),
  ].join('\n\n') + '\n';
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
