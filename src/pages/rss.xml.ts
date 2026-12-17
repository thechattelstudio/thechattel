import { getCollection } from 'astro:content';
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[c]!);
export async function GET({ site }: { site?: URL }) {
  const base = ((site ?? new URL('https://example.com')).origin + import.meta.env.BASE_URL).replace(/\/$/, '');
  const posts = (await getCollection('journal', (p) => !p.data.draft)).sort((a, b) => +b.data.date - +a.data.date);
  const items = posts.map((p) => `<item><title>${esc(p.data.title)}</title><link>${base}/journal/${p.id}/</link><guid>${base}/journal/${p.id}/</guid><description>${esc(p.data.description)}</description><pubDate>${p.data.date.toUTCString()}</pubDate></item>`).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>The Chattel Studio journal</title><link>${base}/journal/</link><description>Field notes, studio news and guides from The Chattel Studio, Barbados.</description>${items}</channel></rss>`, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
