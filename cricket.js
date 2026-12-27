// Pure match logic: no database, no network, so it is easy to test.
export const BATTERS = ['A Rao','K Mehta','S Iyer','R Khan','V Nair','D Singh','M Das','P Joshi','T Gill','N Bose','H Patil'];
export const BOWLERS = ['J Kulkarni','F Ali','G Menon','L Shetty','B Verma'];
export const BUCKETS = ['0-5','6-10','11+'];
export const bucketOf = r => r <= 5 ? '0-5' : r <= 10 ? '6-10' : '11+';
export const points = (guess, actual) => [10, 3, 0][Math.abs(BUCKETS.indexOf(guess) - BUCKETS.indexOf(actual))];
export const inningsDone = b => b.legalBalls >= 120 || b.wickets >= 10;

// The next over fans may predict, or null while an over is in progress.
export function openOver(last) {
  if (!last) return { innings: 1, over: 1 };
  if (inningsDone(last)) return { innings: last.innings + 1, over: 1 };
  return last.legalBalls % 6 === 0 && last.legal ? { innings: last.innings, over: last.over + 1 } : null;
}

export function nextBall(last, rand = Math.random) {
  const fresh = !last || inningsDone(last);
  const p = fresh
    ? { seq: last?.seq ?? 0, innings: (last?.innings ?? 0) + 1, total: 0, wickets: 0, legalBalls: 0, overRuns: 0, crease: [0, 1, 2] }
    : last;
  const over = Math.floor(p.legalBalls / 6) + 1;
  const x = rand();
  const extraType = x < 0.04 ? 'wide' : x < 0.06 ? 'no ball' : null;
  const wicket = !extraType && x > 0.94;
  const runs = extraType || wicket ? 0 : [0,0,0,1,1,1,1,2,4,6][Math.floor(rand() * 10)];
  const extras = extraType ? 1 : 0;
  const legal = !extraType;
  const legalBalls = p.legalBalls + (legal ? 1 : 0);
  let [striker, other, next] = p.crease;
  const batter = BATTERS[striker];
  if (wicket) { striker = Math.min(next, 10); next++; }
  if (runs % 2) [striker, other] = [other, striker];
  if (legal && legalBalls % 6 === 0) [striker, other] = [other, striker];
  const total = p.total + runs + extras;
  return {
    type: 'ball', seq: p.seq + 1, innings: p.innings, over, ball: (p.legalBalls % 6) + 1, legal,
    batter, bowler: BOWLERS[(over - 1) % 5], runs, extras, extraType, wicket,
    total, wickets: p.wickets + (wicket ? 1 : 0), legalBalls,
    overs: `${Math.floor(legalBalls / 6)}.${legalBalls % 6}`,
    runRate: legalBalls ? +(total * 6 / legalBalls).toFixed(2) : 0,
    overRuns: (p.over === over ? p.overRuns : 0) + runs + extras,
    crease: [striker, other, next]
  };
}

export const template = b => `${b.bowler} to ${b.batter}: ` +
  (b.wicket ? 'OUT!' : b.extraType ? `${b.extraType}, one extra.` : b.runs === 0 ? 'no run.' : b.runs >= 4 ? `${b.runs} runs, cleared the field!` : `${b.runs} taken.`);

const best = (balls, key, val) => {
  const t = {};
  for (const b of balls) t[b[key]] = (t[b[key]] || 0) + val(b);
  return Object.entries(t).sort((a, c) => c[1] - a[1])[0];
};

// Every number in an answer is computed here, never written by the LLM.
export function answer(intent, question, balls) {
  const no = "I can't answer that from this innings' data.";
  const last = balls.at(-1);
  if (!last) return no;
  const q = question.toLowerCase();
  const name = BATTERS.find(n => q.includes(n.toLowerCase()));
  if (intent === 'batter_runs' && name) return `${name} has ${balls.filter(b => b.batter === name).reduce((s, b) => s + b.runs, 0)} runs this innings.`;
  if (intent === 'score') return `${last.total}/${last.wickets} after ${last.overs} overs.`;
  if (intent === 'run_rate') return `The run rate is ${last.runRate}.`;
  if (intent === 'sixes' || intent === 'fours') return `${balls.filter(b => b.runs === (intent === 'sixes' ? 6 : 4)).length} ${intent} this innings.`;
  if (intent === 'top_scorer') { const [n, v] = best(balls, 'batter', b => b.runs); return `Top scorer: ${n} with ${v} runs.`; }
  if (intent === 'top_wicket_taker') { const [n, v] = best(balls, 'bowler', b => +b.wicket); return v ? `${n} has the most wickets: ${v}.` : 'No wickets yet.'; }
  return no;
}
