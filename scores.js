// Real match scores from cricketdata.org. Needs CRICKET_API_KEY in .env.
// The free plan allows 100 requests a day, so results are cached for 15 minutes.
let cache = [], at = 0;

export async function scores() {
  const key = process.env.CRICKET_API_KEY;
  if (!key) return { configured: false, matches: [] };
  if (Date.now() - at >= 9e5) {
    at = Date.now();
    try {
      const r = await fetch(`https://api.cricapi.com/v1/currentMatches?apikey=${encodeURIComponent(key)}&offset=0`, { signal: AbortSignal.timeout(5000) });
      const d = await r.json();
      if (d.status === 'success') cache = d.data || [];
      else console.error('Score API:', d.reason || d.status);
    } catch (e) { console.error('Score API failed:', e.name); }
  }
  return { configured: true, matches: cache };
}
