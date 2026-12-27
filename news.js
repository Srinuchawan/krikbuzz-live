// Cricket headlines from the BBC Sport RSS feed, cached for 10 minutes.
const FEED = 'https://feeds.bbci.co.uk/sport/cricket/rss.xml';
let cache = [], at = 0;

export function parse(xml) {
  const pick = (item, tag) => (item.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`))?.[1] || '')
    .replace(/<!\[CDATA\[|\]\]>/g, '').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&amp;/g, '&').trim();
  return (xml.match(/<item>[\s\S]*?<\/item>/g) || []).slice(0, 6)
    .map(i => ({ title: pick(i, 'title'), summary: pick(i, 'description'), link: pick(i, 'link'), date: pick(i, 'pubDate'),
      image: i.match(/<media:thumbnail[^>]*url="(https:\/\/ichef\.bbci\.co\.uk\/[^"]+)"/)?.[1] || '' }))
    .filter(n => n.title && /^https:\/\/www\.bbc\.(com|co\.uk)\//.test(n.link));
}

export async function news() {
  if (Date.now() - at < 6e5) return cache;
  at = Date.now();
  try {
    const r = await fetch(FEED, { signal: AbortSignal.timeout(5000) });
    if (r.ok) cache = parse(await r.text());
  } catch (e) { console.error('News feed failed:', e.message); }
  return cache;
}
