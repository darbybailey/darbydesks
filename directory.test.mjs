import {readFileSync} from 'node:fs';
import test from 'node:test';
import assert from 'node:assert/strict';
const read = file => readFileSync(new URL(file, import.meta.url), 'utf8');
const html = read('index.html');
const md = read('README.md');
const pattern = /https:\/\/github\.com\/darbybailey\/darby-desk-[a-z-]+/g;
test('each desk has its own repository in both lists', () => {
  const urls = html.match(pattern);
  assert.equal(new Set(urls).size, 9);
  assert.deepEqual(urls, md.match(pattern));
  assert.equal(urls.length, 9);
});
test('the directory is self-contained and each card has one destination', () => {
  assert.doesNotMatch(html, /<script[^>]+src=|<iframe|<form|<img|fetch\(/i);
  const cards = html.match(/<article>.*?<\/article>/gs);
  assert.equal(cards.length, 9);
  for (const card of cards) {
    assert.equal(card.match(/<a href=/g)?.length, 1);
    const title = card.match(/<h2>(.*?)<\/h2>/)[1].replaceAll('&amp;', '&');
    assert.ok(md.includes('['+title+']('+card.match(pattern)[0]+')'));
  }
});
