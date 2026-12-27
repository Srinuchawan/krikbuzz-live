import test from 'node:test';
import assert from 'node:assert/strict';
import { parse } from './news.js';

test('parses safe items only', () => {
  const item = link => `<item><title><![CDATA[A &amp; B]]></title><link>${link}</link></item>`;
  const out = parse(item('https://www.bbc.com/sport/x') + item('javascript:alert(1)'));
  assert.equal(out.length, 1);
  assert.equal(out[0].title, 'A & B');
});
