import assert from 'node:assert/strict';
import { test } from 'node:test';
import middleware, { identifyAgent, pageType } from './middleware.js';

const env = { PUBLIC_POSTHOG_KEY: 'k', VERCEL_ENV: 'production' };
function visit(ua, path = '/cv/?email=a@b.pt', e = env) {
  const sent = [];
  const pending = [];
  const request = new Request(`https://camarneiro.com${path}`, { headers: { 'user-agent': ua } });
  const result = middleware(request, { waitUntil: (p) => pending.push(p) }, async (url, init) => sent.push(JSON.parse(init.body)), e);
  return { sent, pending, result };
}

test('identifies agents by whole name', () => {
  assert.equal(identifyAgent('Mozilla/5.0 (compatible; GPTBot/1.2)'), 'GPTBot');
  assert.equal(identifyAgent('Mozilla/5.0 (compatible; notGPTBot/1.2)'), undefined);
  assert.equal(identifyAgent(null), undefined);
});

test('counts an agent without the query string or anything about the visitor', () => {
  const { sent, result } = visit('PerplexityBot/1.0');
  assert.equal(result, undefined);
  assert.equal(sent.length, 1);
  assert.equal(sent[0].properties.page_type, '/cv');
  assert.doesNotMatch(JSON.stringify(sent), /email|a@b\.pt/);
});

test('does not count people, previews or a missing key', () => {
  assert.equal(visit('Mozilla/5.0 (Macintosh) Chrome/140.0 Safari/537.36').sent.length, 0);
  assert.equal(visit('GPTBot/1.2', '/', { ...env, VERCEL_ENV: 'preview' }).sent.length, 0);
  assert.equal(visit('GPTBot/1.2', '/', { VERCEL_ENV: 'production' }).sent.length, 0);
});

test('a PostHog failure never reaches the page', async () => {
  const pending = [];
  middleware(new Request('https://camarneiro.com/', { headers: { 'user-agent': 'GPTBot/1.2' } }),
    { waitUntil: (p) => pending.push(p) }, async () => { throw new Error('down'); }, env);
  await assert.doesNotReject(pending[0]);
});

test('names known pages only', () => {
  assert.equal(pageType('/'), '/');
  assert.equal(pageType('/blog/one-job-per-agent/'), '/blog/one-job-per-agent');
  assert.equal(pageType('/HCGateway/'), '/HCGateway');
  assert.equal(pageType('/wp-login.php'), 'other');
});
