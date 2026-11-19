/* eslint-disable @typescript-eslint/no-explicit-any */
import { GoogleGenAI, Type } from '@google/genai';
import type { Dataset } from './types.js';
import * as metrics from './metrics.js';

/* Built-in AI. Used for the "Ask" search box, competitor keyword ideas, and sorting
   Keepa search results into competitor / compatible / not relevant.

   Claude first (ANTHROPIC_API_KEY, e.g. the monthly API credit that comes with Claude Max),
   Google Gemini as the backup (GEMINI_API_KEY). With both set, a Claude failure such as
   used up credit falls through to Gemini, so the feature keeps working. Models are configurable. */

const CLAUDE_MODEL = () => (process.env.ANTHROPIC_MODEL || 'claude-sonnet-5-5').trim();
const CLAUDE_FAST = () => (process.env.ANTHROPIC_FAST_MODEL || 'claude-haiku-5-5').trim();
const GEMINI_MODEL = () => (process.env.GEMINI_MODEL || 'gemini-2.5-flash-lite').trim();
const claudeKey = () => (process.env.ANTHROPIC_API_KEY || '').trim();
const geminiKey = () => (process.env.GEMINI_API_KEY || '').trim();
const claudeOn = () => claudeKey().length > 0;
const geminiOn = () => geminiKey().length > 0 && geminiKey() !== 'MY_GEMINI_API_KEY';
export const aiConfigured = () => claudeOn() || geminiOn();
export const aiProvider = () => (claudeOn() ? (geminiOn() ? 'Claude, Gemini as backup' : 'Claude') : geminiOn() ? 'Gemini' : 'none');

/* Schemas are written once as JSON schema; Gemini wants its own type names. */
type Schema = { type: 'object' | 'string' | 'array'; properties?: Record<string, Schema>; items?: Schema; enum?: string[]; description?: string; required?: string[] };
const GT: Record<Schema['type'], Type> = { object: Type.OBJECT, string: Type.STRING, array: Type.ARRAY };
function toGemini(s: Schema): any {
  return {
    type: GT[s.type],
    ...(s.description ? { description: s.description } : {}),
    ...(s.enum ? { enum: s.enum } : {}),
    ...(s.properties ? { properties: Object.fromEntries(Object.entries(s.properties).map(([k, v]) => [k, toGemini(v)])) } : {}),
    ...(s.items ? { items: toGemini(s.items) } : {}),
    ...(s.required ? { required: s.required } : {}),
  };
}

let _gem: GoogleGenAI | null = null;
function gemini() {
  if (!_gem) {
    const baseUrl = (process.env.GEMINI_BASE_URL || '').trim(); // override only for tests
    _gem = new GoogleGenAI({ apiKey: geminiKey(), ...(baseUrl ? { httpOptions: { baseUrl } } : {}) });
  }
  return _gem;
}

async function viaGemini<T>(prompt: string, schema: Schema, system: string): Promise<T> {
  const r = await gemini().models.generateContent({
    model: GEMINI_MODEL(),
    contents: prompt,
    config: { systemInstruction: system, responseMimeType: 'application/json', responseSchema: toGemini(schema), temperature: 0.2 },
  });
  try { return JSON.parse(r.text ?? '') as T; } catch { throw new Error('The AI returned an unreadable answer. Try again.'); }
}

/* Claude returns structured JSON by being made to call one tool whose input is the schema. */
async function viaClaude<T>(prompt: string, schema: Schema, system: string, fast: boolean): Promise<T> {
  const base = (process.env.ANTHROPIC_BASE_URL || 'https://api.anthropic.com').trim().replace(/\/$/, '');
  const r = await fetch(`${base}/v1/messages`, {
    method: 'POST',
    headers: { 'x-api-key': claudeKey(), 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
    body: JSON.stringify({
      model: fast ? CLAUDE_FAST() : CLAUDE_MODEL(),
      max_tokens: 1500,
      system,
      messages: [{ role: 'user', content: prompt }],
      tools: [{ name: 'reply', description: 'Give the answer in this exact shape.', input_schema: schema }],
      tool_choice: { type: 'tool', name: 'reply' },
    }),
  });
  const j: any = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(`Claude ${r.status}: ${j?.error?.message ?? 'request failed'}`);
  const use = (j.content ?? []).find((c: any) => c.type === 'tool_use');
  if (!use?.input) throw new Error('The AI returned an unreadable answer. Try again.');
  return use.input as T;
}

let lastClaudeError = '';
export const aiLastError = () => lastClaudeError;

async function json<T>(prompt: string, schema: Schema, system: string, fast = false): Promise<T> {
  if (!aiConfigured()) throw new Error('AI is not configured. Add ANTHROPIC_API_KEY or GEMINI_API_KEY to the server environment.');
  if (claudeOn()) {
    try { const out = await viaClaude<T>(prompt, schema, system, fast); lastClaudeError = ''; return out; }
    catch (e) {
      lastClaudeError = (e as Error).message;
      console.warn('[ai] Claude failed:', lastClaudeError, geminiOn() ? '(using Gemini)' : '');
      if (!geminiOn()) throw new Error(/credit balance/i.test(lastClaudeError) ? 'The AI credit for this month is used up. It comes back at the next monthly top up.' : 'The AI could not answer right now. Try again in a minute.');
    }
  }
  return viaGemini<T>(prompt, schema, system);
}

/* Per-user rate limit so the free tier is never exhausted by one person. */
const calls = new Map<string, number[]>();
export function aiAllowed(who: string, perHour = 40): boolean {
  const now = Date.now();
  const list = (calls.get(who) ?? []).filter((t) => now - t < 3600_000);
  if (list.length >= perHour) { calls.set(who, list); return false; }
  list.push(now); calls.set(who, list);
  return true;
}

/** Compact snapshot of the brand for the model (keeps tokens low). */
function context(ds: Dataset) {
  const ov = metrics.overview(ds, 4);
  const ch = metrics.channels(ds, 4);
  const an = metrics.analysis(ds);
  const pr = metrics.protection(ds);
  const ad = metrics.ads(ds, 4);
  const dc = metrics.d2c(ds, 4);
  return {
    brand: ds.brand.name,
    period: ov.period,
    kpis: ov.kpis.map((k) => ({ [k.label]: k.value, change: k.change })),
    risk: ov.risk,
    channels: ch.cards,
    stockWarnings: ch.stockWarnings,
    topProducts: ch.top,
    bottomProducts: ch.bottom,
    products: an.products.map((p) => ({ sku: p.sku, name: p.name, asin: p.asin, bsr: p.bsr, bsrAvg30: p.bsrAvg30, bsrAvg90: p.bsrAvg90, price: p.price, priceAvg90: p.priceAvg90, rating: p.rating, reviews: p.reviews, lowestCompetitorPrice: p.lowestCompetitor, weAreCheapest: p.cheapest, competitorsTracked: p.competitors })),
    competitors: ds.competitors.map((c) => {
      const s = ds.snapshots.filter((x) => x.asin === c.asin).sort((a, b) => b.day.localeCompare(a.day))[0];
      return { forSku: c.sku, asin: c.asin, kind: c.kind, brand: s?.brand, title: s?.title?.slice(0, 80), price: s?.price, bsr: s?.bsr, monthlySold: s?.monthlySold };
    }),
    openCases: pr.cases.filter((c) => c.status === 'flagged' || c.status === 'reviewing').slice(0, 40).map((c) => ({ type: c.type, severity: c.severity, sku: c.sku, title: c.title, detail: c.detail, opened: c.openedAt.slice(0, 10) })),
    sellersOnListings: pr.sellers.map((s) => ({ seller: s.sellerName, authorised: s.authorised, listings: s.listings.length })),
    d2cStore: dc.hasData ? { kpis: dc.kpis, change: dc.change } : 'no D2C store data uploaded',
    ads: { kpis: ad.kpis, byChannel: ad.byChannel.map((c) => ({ channel: c.channel, spend: c.spend, adSales: c.adSales, roas: c.roas, acosPct: c.acosPct, spendGrowth: c.spendGrowth })), campaigns: ad.campaigns.slice(0, 15) },
  };
}

const TABS = ['overview', 'channels', 'protection', 'analysis', 'ads', 'logistics'];

export async function ask(ds: Dataset, question: string) {
  const system = [
    'You are the analyst inside Loopretail\'s brand dashboard for UK marketplaces.',
    'Answer ONLY from the JSON data provided. If the data does not contain the answer, say what is missing and which sheet or Keepa check would provide it.',
    'Money is GBP (£). BSR: lower is better. Be specific with numbers, product names and SKUs.',
    'Keep it short: 2 to 5 sentences, or a few bullet lines when listing items. No preamble.',
  ].join(' ');
  const prompt = `DATA:\n${JSON.stringify(context(ds))}\n\nQUESTION: ${question.slice(0, 500)}`;
  return json<{ answer: string; tab: string; skus: string[] }>(prompt, {
    type: 'object',
    properties: {
      answer: { type: 'string' },
      tab: { type: 'string', enum: TABS, description: 'The dashboard tab where the user can see this in detail' },
      skus: { type: 'array', items: { type: 'string' }, description: 'SKUs the answer is about, if any' },
    },
    required: ['answer', 'tab', 'skus'],
  }, system);
}

/** Two or three Amazon UK search phrases a shopper would type to find rivals to this product. */
export async function keywordIdeas(product: { name: string; title?: string; brand: string }) {
  const r = await json<{ keywords: string[] }>(
    `Our product: "${product.title || product.name}" by ${product.brand}.\nGive 3 Amazon UK search phrases a shopper would type when looking for this kind of product (generic, no brand names), plus 1 phrase that finds "compatible with ${product.brand}" style listings.`,
    { type: 'object', properties: { keywords: { type: 'array', items: { type: 'string' } } }, required: ['keywords'] },
    'You write short Amazon UK search queries. Reply with JSON only.',
    true,
  );
  return r.keywords.map((k) => k.trim()).filter(Boolean).slice(0, 4);
}

/** Sorts Keepa search results relative to our product. */
export async function classify(product: { name: string; title?: string; brand: string }, items: { asin: string; title: string; brand: string; price: number | null }[]) {
  if (!items.length) return [];
  const r = await json<{ results: { asin: string; kind: 'competitor' | 'compatible' | 'irrelevant' }[] }>(
    `Our product: "${product.title || product.name}" by ${product.brand}.\nCandidates:\n${items.map((i) => `${i.asin} | ${i.brand} | ${i.title.slice(0, 120)} | ${i.price ?? '?'}`).join('\n')}\n\nFor each ASIN: "competitor" = a different brand selling the same kind of product to the same shopper; "compatible" = a listing that says it is compatible with / a replacement for / for use with our brand; "irrelevant" = anything else (accessories for other things, different category, our own brand).`,
    {
      type: 'object',
      properties: { results: { type: 'array', items: { type: 'object', properties: { asin: { type: 'string' }, kind: { type: 'string', enum: ['competitor', 'compatible', 'irrelevant'] } }, required: ['asin', 'kind'] } } },
      required: ['results'],
    },
    'You classify Amazon listings for a brand protection team. Reply with JSON only.',
    true,
  );
  const valid = new Set(items.map((i) => i.asin));
  return r.results.filter((x) => valid.has(x.asin));
}
