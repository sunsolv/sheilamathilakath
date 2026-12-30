// The list of public pages, shared by sitemap.xml, llms.txt, llms-full.txt and the 404 page.
const first = ['home', 'start-here', 'work-with-me', 'one-to-one-coaching', 'group-programs', 'seen', 'retreats', 'sacred-feminine', 'healing-experiences', 'intergenerational-trauma-healing', 'about', 'testimonials', 'free-resources', 'quiz', 'shop', 'book-a-discovery-call'];
const rank = (slug) => (first.includes(slug) ? first.indexOf(slug) : first.length);

export const publicPages = (pages) => pages.filter((p) => !p.noindex).sort((a, b) => rank(a.slug) - rank(b.slug));
export const pageUrl = (page, site) => new URL(page.slug === 'home' ? '' : `${page.slug}/`, site).href;
export const pageName = (page) => (page.slug === 'home' ? 'Home' : page.title.split(' — ')[0]);
