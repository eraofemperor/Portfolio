// Comprehensive Technical SEO, Schema.org, AEO, GEO & Data Consistency Validator
// Run via: npm test (node build/validate.mjs)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DOMAIN, PAGES, PERSON } from './site.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const rd = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
const toFile = (p) => (p.endsWith('/') ? p.slice(1) + 'index.html' : p.slice(1));
const decodeEnt = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>');

let problems = 0;
const fail = (msg) => {
  console.error('FAIL:', msg);
  problems++;
};

const titles = new Set();
const descriptions = new Set();
const faqQuestionsSeen = new Map();
const sitemap = rd('sitemap.xml');
const robots = rd('robots.txt');
const feedXml = rd('feed.xml');

// 1. Robots.txt, Sitemap, .nojekyll & Feed checks
if (!fs.existsSync(path.join(ROOT, '.nojekyll'))) fail('Missing .nojekyll for fast static GitHub Pages deploy');
if (!robots.includes(`Sitemap: ${DOMAIN}/sitemap.xml`)) fail('robots.txt missing canonical Sitemap directive');
if (!robots.includes('Allow: /')) fail('robots.txt missing Allow: /');
if (sitemap.includes('/llms.txt') || sitemap.includes('/llms-full.txt')) fail('sitemap.xml should not list llms.txt / llms-full.txt');
if (!sitemap.includes(`${DOMAIN}/assets/Akhil_Shibu_Data_Analyst_CV.pdf`)) fail('sitemap.xml missing PDF resume');
if (!fs.existsSync(path.join(ROOT, 'assets/Akhil_Shibu_Data_Analyst_CV.pdf'))) fail('Missing assets/Akhil_Shibu_Data_Analyst_CV.pdf');
if (!/<lastBuildDate>/.test(feedXml) || !/<pubDate>/.test(feedXml)) fail('feed.xml missing <lastBuildDate> or <pubDate>');

// Verify sitemap.xml uses genuine varied per-URL lastmod dates
const sitemapDates = new Map();
for (const m of sitemap.matchAll(/<url>\s*<loc>(.*?)<\/loc>\s*<lastmod>(.*?)<\/lastmod>\s*<\/url>/g)) {
  sitemapDates.set(m[1], m[2]);
}
const distinctDates = new Set(sitemapDates.values());
if (distinctDates.size < 2) fail(`sitemap.xml should reflect genuine per-page modification dates (found only ${distinctDates.size} unique date)`);

// 2. Banned stale/inconsistent/privacy strings across output artifacts
const STALE_PATTERNS = [
  [/34,500/, 'Stale MoRTH record count (34,500) found'],
  [/\bMoRTH\b/, 'Stale MoRTH dataset reference found'],
  [/29\.1%/, 'Stale 29.1% figure found'],
  [/64\.2%/, 'Stale 64.2% figure found'],
  [/Who is a good fresher data analyst/i, 'Self-promotional doorway FAQ phrasing found'],
  [/Authoritative/i, 'Banned label "Authoritative" found'],
  [/founder of Akhil Insights/i, 'Removed phrase "founder of Akhil Insights" found'],
  [/Kerala Univ\b(?!ersity)/, 'Abbreviated "Kerala Univ" found'],
  [/vine303@gmail\.com/i, 'Client private email address leaked publicly'],
  [/MCA student/i, 'Outdated "MCA student" phrasing found (should be MCA graduate 2026)'],
];

const scanFiles = [
  ...Object.values(PAGES).map((p) => toFile(p.path)),
  'llms.txt',
  'llms-full.txt',
  'feed.xml',
  'humans.txt',
  'README.md',
  'js/visualizer3d.js',
];

for (const rel of scanFiles) {
  if (!fs.existsSync(path.join(ROOT, rel))) {
    fail(`Missing required artifact: ${rel}`);
    continue;
  }
  const txt = rd(rel);
  for (const [re, msg] of STALE_PATTERNS) {
    if (re.test(txt)) fail(`${rel}: ${msg}`);
  }
  // Ensure every full LinkedIn URL and /in/ slug matches PERSON.linkedin consistently
  for (const m of txt.matchAll(/https?:\/\/[^\s"'<>)\]]*linkedin\.com[^\s"'<>)\]]*/gi)) {
    const cleanUrl = m[0].replace(/[.,;)\]]+$/, '');
    if (cleanUrl !== PERSON.linkedin) fail(`${rel}: inconsistent LinkedIn URL "${cleanUrl}" != "${PERSON.linkedin}"`);
  }
  for (const m of txt.matchAll(/linkedin\.com\/in\/([a-z0-9_-]+)/gi)) {
    if (`https://www.linkedin.com/in/${m[1]}` !== PERSON.linkedin) {
      fail(`${rel}: inconsistent LinkedIn handle "${m[1]}"`);
    }
  }
}

// 3. Per-page HTML, Meta, Schema.org, Entity Separation, Fragment Links & Image checks
for (const page of Object.values(PAGES)) {
  const f = toFile(page.path);
  const h = rd(f);

  // Basic HTML & Meta
  if (!/<html\s+lang="en">/i.test(h)) fail(`${f}: missing <html lang="en">`);
  if (!/<meta\s+name="viewport"/i.test(h)) fail(`${f}: missing viewport meta`);
  if (/<meta\s+name="keywords"/i.test(h)) fail(`${f}: legacy <meta name="keywords"> should not be emitted`);
  if (/profile:username/.test(h)) fail(`${f}: remove ambiguous profile:username meta tag`);

  const h1Count = (h.match(/<h1[\s>]/g) || []).length;
  if (h1Count !== 1) fail(`${f}: expected 1 <h1>, found ${h1Count}`);

  const titleMatch = h.match(/<title>(.*?)<\/title>/);
  const descMatch = h.match(/<meta name="description" content="(.*?)">/);
  const canonMatch = h.match(/<link rel="canonical" href="(.*?)">/);

  if (!titleMatch) { fail(`${f}: missing <title>`); continue; }
  const titleText = decodeEnt(titleMatch[1]);
  if (titleText.length > 60) fail(`${f}: title > 60 chars (${titleText.length}): ${titleText}`);
  if (titles.has(titleText)) fail(`${f}: duplicate title "${titleText}"`);
  titles.add(titleText);

  if (!descMatch) { fail(`${f}: missing meta description`); continue; }
  const descText = decodeEnt(descMatch[1]);
  if (descText.length < 130 || descText.length > 160) fail(`${f}: description length ${descText.length} outside 130-160`);
  if (descriptions.has(descText)) fail(`${f}: duplicate meta description`);
  descriptions.add(descText);

  if (!canonMatch) { fail(`${f}: missing canonical link`); continue; }
  const canon = canonMatch[1];
  if (canon !== DOMAIN + page.path) fail(`${f}: canonical ${canon} != ${DOMAIN + page.path}`);
  if (!sitemapDates.has(canon)) fail(`${f}: canonical ${canon} missing from sitemap.xml`);

  for (const prop of ['og:title', 'og:description', 'og:url', 'og:image', 'og:type']) {
    if (!h.includes(`property="${prop}"`)) fail(`${f}: missing ${prop}`);
  }
  if (!h.includes('name="twitter:card"')) fail(`${f}: missing twitter:card`);

  // JSON-LD deep validation
  const ldBlocks = [...h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  if (ldBlocks.length !== 1) fail(`${f}: expected 1 JSON-LD script, found ${ldBlocks.length}`);
  let graphTypes = [];
  for (const m of ldBlocks) {
    const parsed = JSON.parse(m[1]);
    if (parsed['@context'] !== 'https://schema.org' || !Array.isArray(parsed['@graph'])) {
      fail(`${f}: invalid JSON-LD @context/@graph structure`);
      continue;
    }
    for (const node of parsed['@graph']) {
      graphTypes.push(node['@type']);
      if (node['@type'] === 'WebSite') {
        if (node.name !== PERSON.brand) fail(`${f}: WebSite.name should be "${PERSON.brand}"`);
        if (node.about?.['@id'] !== `${DOMAIN}/#akhil`) fail(`${f}: WebSite.about missing Person @id link`);
      }
      if (node['@type'] === 'Person') {
        if (!node.name || !node.url || !node.image || !Array.isArray(node.sameAs) || node.sameAs.length < 2) {
          fail(`${f}: incomplete Person schema`);
        }
        if (Array.isArray(node.alternateName) && node.alternateName.includes(PERSON.brand)) {
          fail(`${f}: Person.alternateName must NOT include brand "${PERSON.brand}"`);
        }
        if (node.alternateName === PERSON.brand) {
          fail(`${f}: Person.alternateName must NOT equal brand "${PERSON.brand}"`);
        }
      }
      if (node.dateModified && sitemapDates.get(canon) && node.dateModified !== sitemapDates.get(canon)) {
        fail(`${f}: ${node['@type']}.dateModified (${node.dateModified}) != sitemap lastmod (${sitemapDates.get(canon)})`);
      }
      if (node['@type'] === 'Article') {
        for (const req of ['headline', 'author', 'datePublished', 'dateModified', 'image', 'wordCount', 'mainEntityOfPage']) {
          if (!node[req]) fail(`${f}: Article schema missing ${req}`);
        }
        if (node.datePublished && node.dateModified && node.dateModified < node.datePublished) {
          fail(`${f}: Article dateModified (${node.dateModified}) earlier than datePublished (${node.datePublished})`);
        }
      }
      if (node['@type'] === 'SoftwareApplication') {
        if (node.codeRepository === PERSON.github) {
          fail(`${f}: SoftwareApplication.codeRepository points to generic GitHub profile`);
        }
        if (!Array.isArray(node.featureList) || !node.featureList.length) {
          fail(`${f}: SoftwareApplication missing featureList`);
        }
      }
      if (node['@type'] === 'Review') {
        if (node.author?.email) fail(`${f}: Review.author must not publish client email`);
      }
      if (node['@type'] === 'Service' && Array.isArray(node.review)) {
        for (const rev of node.review) {
          if (rev.author?.email) fail(`${f}: Service.review.author must not publish client email`);
        }
      }
      if (node['@type'] === 'FAQPage') {
        if (!Array.isArray(node.mainEntity) || !node.mainEntity.length) {
          fail(`${f}: empty FAQPage`);
        } else {
          for (const q of node.mainEntity) {
            if (faqQuestionsSeen.has(q.name)) {
              fail(`${f}: duplicate FAQPage schema question "${q.name}" (already on ${faqQuestionsSeen.get(q.name)})`);
            }
            faqQuestionsSeen.set(q.name, f);
          }
        }
      }
      if (node.speakable && Array.isArray(node.speakable.cssSelector)) {
        for (const sel of node.speakable.cssSelector) {
          const cls = sel.replace(/^\./, '');
          if (!new RegExp(`class="[^"]*\\b${cls}\\b`).test(h)) {
            fail(`${f}: speakable selector "${sel}" not found in rendered HTML`);
          }
        }
      }
    }
  }
  if (page.path === '/about/' && !graphTypes.includes('ProfilePage')) fail(`${f}: /about/ must emit ProfilePage schema`);
  if (page.path === '/freelance/' && !graphTypes.includes('Service')) fail(`${f}: /freelance/ must emit Service schema`);
  if (page.path.startsWith('/articles/') && page.path !== '/articles/' && !graphTypes.includes('Article')) fail(`${f}: article page missing Article schema`);
  if (page.path !== '/' && !graphTypes.includes('BreadcrumbList')) fail(`${f}: inner page missing BreadcrumbList schema`);
  if (page.path === '/' && graphTypes.includes('FAQPage')) fail(`${f}: Home page should not emit duplicate FAQPage schema`);

  // Internal href, fragment #anchor & src asset integrity
  for (const m of h.matchAll(/(href|src)="(\/[^"]*)"/g)) {
    const [, attr, full] = m;
    const [rawPath, frag] = full.split('#');
    const targetFile = toFile(rawPath);
    if (!fs.existsSync(path.join(ROOT, targetFile))) {
      fail(`${f}: broken internal ${attr} "${full}"`);
      continue;
    }
    if (frag && targetFile.endsWith('.html')) {
      const targetHtml = targetFile === f ? h : rd(targetFile);
      if (!new RegExp(`id="${frag}"`).test(targetHtml)) {
        fail(`${f}: broken internal fragment "#${frag}" in "${full}"`);
      }
    }
  }
  for (const m of h.matchAll(/href="#([^"]+)"/g)) {
    const frag = m[1];
    if (!new RegExp(`id="${frag}"`).test(h)) fail(`${f}: broken same-page fragment "#${frag}"`);
  }

  // Image SEO & CLS prevention (alt, width, height required on every <img>)
  for (const m of h.matchAll(/<img [^>]*>/g)) {
    const tag = m[0];
    if (!/alt="[^"]+"/.test(tag)) fail(`${f}: <img> missing descriptive alt: ${tag}`);
    if (!/width="\d+"/.test(tag) || !/height="\d+"/.test(tag)) fail(`${f}: <img> missing width/height (CLS risk): ${tag}`);
  }

  console.log(`${f}: h1=${h1Count} title=${titleText.length}ch desc=${descText.length}ch lastmod=${sitemapDates.get(canon)} types=[${graphTypes.join(',')}] OK`);
}

// 4. Freelance keyword coverage + stuffing guard
const fl = rd('freelance/index.html');
const flText = fl.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ');
const flWords = flText.split(/\s+/).filter(Boolean).length;
const flHits = (flText.match(/freelanc/gi) || []).length;
const flDensity = (100 * flHits) / flWords;
for (const phrase of ['freelance data analyst', 'freelance business analyst', 'freelance power bi developer', 'freelance excel dashboard', 'freelance data cleaning']) {
  if (!flText.toLowerCase().includes(phrase)) fail(`freelance/index.html: missing keyword phrase "${phrase}"`);
}
if (flDensity > 5) fail(`freelance/index.html: keyword density too high (${flDensity.toFixed(1)}% > 5%), looks like stuffing`);
console.log(`freelance keyword density: ${flHits} / ${flWords} words = ${flDensity.toFixed(1)}% | sitemap distinct dates: ${[...distinctDates].join(', ')}`);
if (!/mailto:akhilshibu03@gmail\.com\?subject=/.test(fl)) fail('freelance/index.html: missing Request a Quote mailto button');
for (const [f, label] of [['index.html', 'home'], ['llms.txt', 'llms.txt'], ['llms-full.txt', 'llms-full.txt']]) {
  if (!/freelance data analyst/i.test(rd(f))) fail(`${label}: missing freelance data analyst keyword`);
}
const flArticle = 'articles/how-to-hire-a-freelance-data-analyst/index.html';
if (!fs.existsSync(path.join(ROOT, flArticle))) fail(`missing ${flArticle}`);

console.log(problems ? `\nFAILED with ${problems} issue(s)` : '\nAll Technical SEO, Schema.org, AEO & Data Consistency checks passed!');
process.exit(problems ? 1 : 0);
