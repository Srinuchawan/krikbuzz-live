import test from 'node:test';
import assert from 'node:assert';
import { nextBall, openOver, points, answer } from './cricket.js';

test('score adds up, overs count legal balls only, innings end', () => {
  let b, runs = 0, legal = 0;
  for (let i = 0; i < 2000; i++) {
    const n = nextBall(b);
    if (b && n.innings !== b.innings) { runs = 0; legal = 0; }
    runs += n.runs + n.extras; legal += n.legal ? 1 : 0;
    assert.equal(n.total, runs);
    assert.equal(n.legalBalls, legal);
    assert.ok(n.legalBalls <= 120 && n.wickets <= 10);
    b = n;
  }
});
test('prediction scoring', () => {
  assert.equal(points('0-5', '0-5'), 10);
  assert.equal(points('0-5', '6-10'), 3);
  assert.equal(points('0-5', '11+'), 0);
});
test('over opens only between overs', () => {
  assert.deepEqual(openOver(), { innings: 1, over: 1 });
  assert.equal(openOver(nextBall(undefined, () => 0.5)), null);
});
test('refuses unknown questions', () => assert.match(answer('none', 'who wins?', [nextBall()]), /can't/));
