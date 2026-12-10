#!/usr/bin/env node
/**
 * Verify sitemap routes against a preview/base URL.
 * Usage: node scripts/verify-preview.mjs https://localhost:4173
 */
import fs from 'node:fs';
import path from 'node:path';

const baseArg = process.argv[2] || 'http://127.0.0.1:4173';
const base = baseArg.replace(/\/$/, '');
const sitemapPath = path.resolve('public/sitemap.xml');
const xml = fs.readFileSync(sitemapPath, 'utf8');
const productionUrls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);

const toPreview = (prodUrl) => {
  const u = new URL(prodUrl);
  return `${base}${u.pathname === '/' ? '/' : u.pathname}`;
};

const results = [];
let ok = 0;
let fail = 0;

for (const prod of productionUrls) {
  const url = toPreview(prod);
  const pathname = new URL(prod).pathname;
  try {
    const res = await fetch(url, { redirect: 'manual' });
    const html = res.status >= 200 && res.status < 400 ? await res.text() : '';
    const title = (html.match(/<title>([^<]*)<\/title>/i) || [])[1] || '';
    const canonical = (html.match(/rel=["']canonical["'][^>]*href=["']([^"']+)["']/i) || html.match(/href=["']([^"']+)["'][^>]*rel=["']canonical["']/i) || [])[1] || '';
    const robots = (html.match(/name=["']robots["'][^>]*content=["']([^"']+)["']/i) || html.match(/content=["']([^"']+)["'][^>]*name=["']robots["']/i) || [])[1] || '';
    const h1 = (html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i) || [])[1]?.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim() || '';
    const hasJsonLd = /application\/ld\+json/i.test(html);
    const hasMain = /id=["']main-content["']/i.test(html) || /<main/i.test(html);
    const statusOk = res.status === 200 || res.status === 304;
    const entry = {
      path: pathname || '/',
      status: res.status,
      title: title.slice(0, 120),
      h1: h1.slice(0, 120),
      canonical,
      robots,
      hasJsonLd,
      hasMain,
      ok: statusOk && hasMain && Boolean(title)
    };
    results.push(entry);
    if (entry.ok) ok += 1;
    else fail += 1;
    console.log(`${entry.ok ? 'OK' : 'FAIL'} ${entry.status} ${pathname || '/'} | ${entry.title}`);
  } catch (error) {
    fail += 1;
    results.push({ path: pathname || '/', status: 0, error: String(error), ok: false });
    console.log(`FAIL 0 ${pathname || '/'} | ${error}`);
  }
}

const report = {
  base,
  checkedAt: new Date().toISOString(),
  total: productionUrls.length,
  ok,
  fail,
  results
};

fs.writeFileSync('tmp-preview-verify.json', JSON.stringify(report, null, 2));
console.log(`\nChecked ${report.total}: ${ok} ok, ${fail} fail`);
console.log('Wrote tmp-preview-verify.json');
process.exit(fail ? 1 : 0);
