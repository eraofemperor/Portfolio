// Static site generator: node build/build.mjs
// Outputs semantic HTML pages (zero JS required to read content), sitemap, robots, RSS, llms.txt, and optimized WebP images.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import {
  DOMAIN,
  PDF_LASTMOD,
  PERSON,
  PROJECTS,
  FAQS,
  HOME_FAQS,
  ARTICLES,
  PAGES,
  INDEXNOW_KEY,
  BING_VERIFICATION,
  GOOGLE_VERIFICATION,
  YANDEX_VERIFICATION,
  EXPERIENCE,
  EDUCATION,
  CERTIFICATES,
  SKILLS_CATEGORIES,
  FREELANCE_SERVICES,
  FREELANCE_ROLES,
  FREELANCE_FAQS,
  CLIENT_REVIEWS,
} from './site.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const stripHtml = (s) => String(s).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const url = (p) => DOMAIN + p;
const write = (rel, content) => {
  const f = path.join(ROOT, rel);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, content);
};
const errors = [];
const warns = [];

/* ------------------------------ images ------------------------------ */
async function buildImages() {
  const src = path.join(ROOT, 'assets/akhil-profile.jpg');
  const tmp = fs.readFileSync(src);
  await sharp(tmp).resize(500, 625, { fit: 'cover', position: 'top' }).webp({ quality: 78 }).toFile(path.join(ROOT, 'assets/akhil-profile-500.webp'));
  await sharp(tmp).resize(250, 312, { fit: 'cover', position: 'top' }).webp({ quality: 78 }).toFile(path.join(ROOT, 'assets/akhil-profile-250.webp'));
  await sharp(tmp).resize(1200, 630, { fit: 'cover', position: 'top' }).jpeg({ quality: 82, mozjpeg: true }).toFile(path.join(ROOT, 'assets/akhil-og-image.tmp.jpg'));
  fs.renameSync(path.join(ROOT, 'assets/akhil-og-image.tmp.jpg'), path.join(ROOT, 'assets/akhil-og-image.jpg'));
  await sharp(tmp).resize(500, 625, { fit: 'inside' }).jpeg({ quality: 78, mozjpeg: true }).toFile(path.join(ROOT, 'assets/akhil-profile-500.jpg'));

  // PWA icons referenced by manifest.json
  for (const s of [192, 512]) {
    const svg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${s}" viewBox="0 0 32 32"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2563EB"/><stop offset="1" stop-color="#0D9488"/></linearGradient></defs><rect width="32" height="32" rx="8" fill="url(#g)"/><path d="M6 22l6-8 5 4 9-11" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="26" cy="7" r="3" fill="#F59E0B"/></svg>`);
    await sharp(svg).png().toFile(path.join(ROOT, `assets/icon-${s}.png`));
  }

  // Project thumbnails (WebP). Real screenshots in assets/screenshots/<slug>.(png|jpg|webp) are used automatically.
  for (const p of PROJECTS) {
    const shot = ['png', 'jpg', 'jpeg', 'webp'].map((e) => path.join(ROOT, `assets/screenshots/${p.slug}.${e}`)).find((f) => fs.existsSync(f));
    const input = shot ? fs.readFileSync(shot) : Buffer.from(thumbSvg(p.slug));
    for (const w of [320, 640]) {
      await sharp(input).resize(w, Math.round((w * 9) / 16), { fit: 'cover', position: 'top' }).webp({ quality: 82 }).toFile(path.join(ROOT, `assets/thumb-${p.slug}-${w}.webp`));
    }
    if (shot) {
      await sharp(input).resize(1200, null, { withoutEnlargement: true }).webp({ quality: 84 }).toFile(path.join(ROOT, `assets/${p.slug}-full.webp`));
    }
  }
}

function thumbSvg(slug) {
  const bg = '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#EFF6FF"/><stop offset="1" stop-color="#F0FDFA"/></linearGradient></defs><rect width="640" height="360" fill="url(#g)"/>';
  const wrap = (inner) => `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360" viewBox="0 0 640 360" font-family="Arial, Helvetica, sans-serif">${bg}${inner}</svg>`;
  if (slug === 'kerala-road-accident-analysis') {
    return wrap(`<text x="32" y="54" font-size="20" font-weight="700" fill="#0F172A">Kerala Police Road Accidents (2020&#8211;2025) &#183; 114 rows</text>
<rect x="32" y="92" width="276" height="174" rx="16" fill="#fff" stroke="#BFDBFE" stroke-width="2"/><text x="170" y="172" text-anchor="middle" font-size="44" font-weight="800" fill="#2563EB">+79% / +25%</text><text x="170" y="212" text-anchor="middle" font-size="14" fill="#475569">accidents vs. deaths (6-yr trend)</text>
<rect x="332" y="92" width="276" height="174" rx="16" fill="#fff" stroke="#99F6E4" stroke-width="2"/><text x="470" y="172" text-anchor="middle" font-size="46" font-weight="800" fill="#0F766E">12.3 / 100</text><text x="470" y="212" text-anchor="middle" font-size="14" fill="#475569">Palakkad fatality rate (#1 rank)</text>
<text x="32" y="320" font-size="15" fill="#475569">Python (Pandas) &#183; SQL Window Functions &#183; Power BI &#183; Excel</text>`);
  }
  if (slug === 'datasentrix') {
    const steps = ['Upload', 'Schema', 'Clean', 'Z-Score', 'KPIs &amp; AI'];
    const boxes = steps.map((s, i) => `<rect x="${30 + i * 120}" y="148" width="100" height="64" rx="12" fill="#fff" stroke="${i === 4 ? '#0D9488' : '#2563EB'}" stroke-width="2"/><text x="${80 + i * 120}" y="186" text-anchor="middle" font-size="14" font-weight="700" fill="#0F172A">${s}</text>${i < 4 ? `<path d="M${132 + i * 120} 180h16" stroke="#2563EB" stroke-width="2"/>` : ''}`).join('');
    return wrap(`<text x="32" y="54" font-size="20" font-weight="700" fill="#0F172A">DataSentrix &#183; 200,000-row automated analytics</text>${boxes}<text x="32" y="320" font-size="15" fill="#475569">Python &#183; Django &#183; PostgreSQL &#183; Pandas &#183; ECharts</text>`);
  }
  const bars = [90, 140, 110, 170, 130, 190].map((h, i) => `<rect x="${44 + i * 40}" y="${290 - h}" width="26" height="${h}" rx="4" fill="${i % 2 ? '#0D9488' : '#2563EB'}" opacity=".85"/>`).join('');
  const kpis = ['57% NA', '22% Pac', '31% Bach'].map((k, i) => `<rect x="${320 + i * 100}" y="96" width="88" height="64" rx="10" fill="#fff" stroke="#BFDBFE" stroke-width="2"/><text x="${364 + i * 100}" y="134" text-anchor="middle" font-size="13" font-weight="700" fill="#0F172A">${k}</text>`).join('');
  return wrap(`<text x="32" y="54" font-size="20" font-weight="700" fill="#0F172A">Bike Sales &#183; 1,000-row Excel Dashboard</text>${kpis}<rect x="320" y="184" width="288" height="104" rx="12" fill="#fff" stroke="#E2E8F0" stroke-width="2"/><path d="M340 262l50-34 50 20 60-48 50 14 40-30" fill="none" stroke="#F59E0B" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>${bars}<text x="32" y="326" font-size="15" fill="#475569">Power Query &#183; Pivot Tables &#183; XLOOKUP &#183; Slicers</text>`);
}

/* ------------------------------ schema ------------------------------ */
const personNode = () => ({
  '@type': 'Person',
  '@id': url('/#akhil'),
  name: PERSON.name,
  givenName: PERSON.givenName,
  familyName: PERSON.familyName,
  alternateName: PERSON.alternateNames,
  url: url('/'),
  image: {
    '@type': 'ImageObject',
    url: url('/assets/akhil-profile-500.jpg'),
    width: 500,
    height: 625,
  },
  email: PERSON.email,
  telephone: PERSON.phoneHref,
  jobTitle: PERSON.role,
  description: PERSON.bio,
  nationality: { '@type': 'Country', name: 'India' },
  knowsLanguage: ['English'],
  address: { '@type': 'PostalAddress', addressLocality: PERSON.locality, addressRegion: PERSON.region, addressCountry: PERSON.country },
  homeLocation: { '@type': 'Place', name: 'Thiruvananthapuram, Kerala, India' },
  alumniOf: [
    { '@type': 'CollegeOrUniversity', name: PERSON.college },
    { '@type': 'CollegeOrUniversity', name: PERSON.university },
  ],
  hasCredential: [
    { '@type': 'EducationalOccupationalCredential', credentialCategory: 'degree', name: 'Master of Computer Applications (MCA) — Overall CGPA 8.48', recognizedBy: { '@type': 'CollegeOrUniversity', name: PERSON.university } },
    { '@type': 'EducationalOccupationalCredential', credentialCategory: 'degree', name: 'Bachelor of Computer Applications (BCA) — Overall CGPA 7.4', recognizedBy: { '@type': 'CollegeOrUniversity', name: PERSON.university } },
    { '@type': 'EducationalOccupationalCredential', credentialCategory: 'certificate', name: 'Google AI Essentials', recognizedBy: { '@type': 'Organization', name: 'Coursera / Google' } },
    { '@type': 'EducationalOccupationalCredential', credentialCategory: 'certificate', name: 'Prompt Engineering', recognizedBy: { '@type': 'Organization', name: 'Infosys Springboard' } },
  ],
  knowsAbout: [
    'SQL', 'SQL Window Functions', 'PostgreSQL', 'MySQL', 'SQLite',
    'Power BI', 'DAX', 'Star Schema Modeling', 'Power Query',
    'Python', 'Pandas', 'NumPy', 'Matplotlib', 'Django', 'ECharts',
    'Microsoft Excel', 'Pivot Tables', 'XLOOKUP', 'Google Sheets',
    'ETL Pipelines', 'Data Cleaning', 'Data Validation', 'Exploratory Data Analysis',
    'Statistical Analysis', 'Z-Score Outlier Detection', 'KPI Reporting',
    'Business Intelligence', 'Business Analysis', 'REST API Testing', 'Quality Assurance',
    'Freelance Data Analysis', 'Freelance Business Analysis', 'Freelance Power BI Development',
  ],
  sameAs: [PERSON.github, PERSON.linkedin, ...PERSON.extraSameAs],
  hasOccupation: [
    { '@type': 'Occupation', name: 'Data Analyst', occupationLocation: { '@type': 'Country', name: 'India' }, skills: 'SQL, Power BI, Python, Microsoft Excel, Data Cleaning, ETL, EDA' },
    { '@type': 'Occupation', name: 'Business Intelligence Analyst', occupationLocation: { '@type': 'Country', name: 'India' }, skills: 'Power BI, DAX, Star Schema, KPI Dashboards, Data Modeling, SQL' },
    { '@type': 'Occupation', name: 'Business Analyst', occupationLocation: { '@type': 'Country', name: 'India' }, skills: 'KPI Reporting, Variance Analysis, Requirements Gathering, SQL, Power BI, Excel' },
    { '@type': 'Occupation', name: 'Freelance Data Analyst', occupationLocation: { '@type': 'Country', name: 'India' }, skills: 'Data Cleaning, EDA, Statistical Analysis, Power BI, Excel Dashboards, Business Analysis' },
  ],
  mainEntityOfPage: url('/about/'),
});

const websiteNode = () => ({
  '@type': 'WebSite',
  '@id': url('/#website'),
  url: url('/'),
  name: 'Akhil Insights',
  alternateName: 'Akhil Shibu Portfolio',
  inLanguage: 'en',
  about: { '@id': url('/#akhil') },
  author: { '@id': url('/#akhil') },
  publisher: { '@id': url('/#akhil') },
});

const webPageNode = (page, type = 'WebPage', speakableSelectors = null) => {
  const node = {
    '@type': type,
    '@id': url(page.path) + '#webpage',
    url: url(page.path),
    name: page.title,
    description: page.description,
    inLanguage: 'en',
    isPartOf: { '@id': url('/#website') },
    about: { '@id': url('/#akhil') },
    author: { '@id': url('/#akhil') },
    dateModified: page.lastmod,
  };
  if (speakableSelectors && speakableSelectors.length) {
    node.speakable = {
      '@type': 'SpeakableSpecification',
      cssSelector: speakableSelectors,
    };
  }
  return node;
};

const crumbs = (items) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, p], i) => ({ '@type': 'ListItem', position: i + 1, name, item: url(p) })),
});

const faqNode = (page, faqs) => ({
  '@type': 'FAQPage',
  '@id': url(page.path) + '#faq',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a + (f.more ? ' ' + f.more : '') },
  })),
});

/* ------------------------------ layout ------------------------------ */
const NAV = [
  ['/', 'Home'],
  ['/about/', 'About'],
  ['/projects/', 'Projects'],
  ['/freelance/', 'Freelance'],
  ['/articles/', 'Articles'],
  ['/faq/', 'FAQ'],
  ['/about/#contact', 'Contact'],
];

function head(page, { graph, preload = '', ogType = 'website', ogImage = '/assets/akhil-og-image.jpg', ogAlt = 'Akhil Shibu, Data Analyst and Power BI specialist from Kerala', articleMeta = null }) {
  if (page.title.length > 60) errors.push(`Title >60 (${page.title.length}): ${page.title}`);
  if (page.description.length > 155 || page.description.length < 135) errors.push(`Description ${page.description.length} chars (want 135-155): ${page.path}`);
  const profileMeta = ogType === 'profile'
    ? `\n  <meta property="profile:first_name" content="${PERSON.givenName}">\n  <meta property="profile:last_name" content="${PERSON.familyName}">`
    : ogType === 'article' && articleMeta
      ? `\n  <meta property="article:author" content="${PERSON.name}">\n  <meta property="article:published_time" content="${articleMeta.published}">\n  <meta property="article:modified_time" content="${articleMeta.modified}">`
      : '';
  const jsonld = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 2);
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(page.title)}</title>
  <meta name="description" content="${esc(page.description)}">
  <meta name="author" content="${PERSON.name}">${BING_VERIFICATION ? `\n  <meta name="msvalidate.01" content="${BING_VERIFICATION}">` : ''}${GOOGLE_VERIFICATION ? `\n  <meta name="google-site-verification" content="${GOOGLE_VERIFICATION}">` : ''}${YANDEX_VERIFICATION ? `\n  <meta name="yandex-verification" content="${YANDEX_VERIFICATION}">` : ''}
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
  <meta name="geo.region" content="IN-KL">
  <meta name="geo.placename" content="Thiruvananthapuram, Kerala, India">
  <meta name="theme-color" content="#ffffff">
  <link rel="canonical" href="${url(page.path)}">
  <link rel="author" href="${DOMAIN}/about/">
  <link rel="me" href="${PERSON.github}">
  <link rel="me" href="${PERSON.linkedin}">
  <link rel="icon" href="/assets/icon-192.png" type="image/png">
  <link rel="manifest" href="/manifest.json">
  <link rel="alternate" type="application/rss+xml" title="Akhil Insights RSS Feed" href="${DOMAIN}/feed.xml">

  <meta property="og:type" content="${ogType}">
  <meta property="og:site_name" content="Akhil Insights">
  <meta property="og:title" content="${esc(page.title)}">
  <meta property="og:description" content="${esc(page.description)}">
  <meta property="og:url" content="${url(page.path)}">
  <meta property="og:image" content="${DOMAIN}${ogImage}">
  <meta property="og:image:type" content="${ogImage.endsWith('.webp') ? 'image/webp' : 'image/jpeg'}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${esc(ogAlt)}">
  <meta property="og:locale" content="en_IN">${profileMeta}
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(page.title)}">
  <meta name="twitter:description" content="${esc(page.description)}">
  <meta name="twitter:image" content="${DOMAIN}${ogImage}">

  <link rel="preload" href="/assets/fonts/inter-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/assets/fonts/outfit-latin.woff2" as="font" type="font/woff2" crossorigin>
  <script>document.documentElement.classList.add('js')</script>
${preload}  <link rel="stylesheet" href="/css/style.css">

  <script type="application/ld+json">
${jsonld}
  </script>
</head>`;
}

const HAS_CONTACT = new Set(['/', '/about/', '/faq/', '/resume/', '/freelance/']);
const SPY = { '/': 'home', '/projects/': 'projects', '/freelance/': 'client-reviews', '/faq/': 'faq-teaser', '/about/#contact': 'contact' };

function header(current) {
  const links = NAV.map(([href, label]) => {
    const active = href === current ? ' active" aria-current="page' : '';
    const target = href === '/about/#contact' && HAS_CONTACT.has(current) ? '#contact' : href;
    const spy = current === '/' && SPY[href] ? ` data-section="${SPY[href]}"` : '';
    return `        <li><a class="nav-link${active}" href="${target}"${spy}>${label}</a></li>`;
  }).join('\n');
  return `<body>
  <a class="skip-link" href="#mainContent">Skip to main content</a>
  <header class="site-header">
    <nav class="container site-nav" aria-label="Main Navigation">
      <a class="nav-brand" href="/">
        <span class="brand-badge" aria-hidden="true"><svg viewBox="0 0 36 36" width="36" height="36" focusable="false"><defs><linearGradient id="bmk" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2563EB"/><stop offset="1" stop-color="#0D9488"/></linearGradient></defs><rect width="36" height="36" rx="10" fill="url(#bmk)"/><text x="18" y="20" text-anchor="middle" font-family="Outfit, Inter, sans-serif" font-size="15" font-weight="800" fill="#fff" letter-spacing="-0.5">AS</text><path d="M8 28l6-4 5 2 9-6" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" opacity=".85"/><circle cx="28" cy="20" r="2" fill="#F59E0B"/></svg></span>
        <span class="brand-text">Akhil Insights</span>
        <span class="brand-sub">Data Analyst</span>
      </a>
      <button class="nav-toggle" id="navToggle" type="button" aria-expanded="false" aria-controls="navMenu" aria-label="Toggle navigation menu">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
      </button>
      <ul class="nav-menu" id="navMenu">
${links}
        <li><a class="nav-cta" href="/assets/Akhil_Shibu_Data_Analyst_CV.pdf" download>Resume</a></li>
      </ul>
    </nav>
  </header>
`;
}

function footer() {
  return `
  <footer class="site-footer">
    <div class="container footer-inner">
      <div><strong>${PERSON.name}</strong> &middot; ${PERSON.role}</div>
      <nav class="footer-nav" aria-label="Footer Navigation">
        <a href="/about/">About Akhil Shibu</a>
        <a href="/resume/">Online resume</a>
        <a href="/projects/">Case studies</a>
        <a href="/freelance/">Hire a Freelance Data Analyst</a>
        <a href="/articles/">Articles</a>
        <a href="/projects/kerala-road-accident-analysis/">Kerala Road Accident Analytics</a>
        <a href="/projects/datasentrix/">DataSentrix</a>
        <a href="/projects/bike-sales-dashboard/">Bike Sales Dashboard</a>
        <a href="/faq/">FAQ &amp; Glossary</a>
        <a href="${PERSON.github}" rel="me noopener noreferrer" target="_blank">GitHub</a>
        <a href="${PERSON.linkedin}" rel="me noopener noreferrer" target="_blank">LinkedIn</a>
      </nav>
      <div>&copy; <span id="currentYear">2026</span> ${PERSON.name}. All rights reserved.</div>
    </div>
    <div class="container"><p class="entity-statement">${PERSON.intro}</p></div>
  </footer>
  <a class="mobile-cta" href="/assets/Akhil_Shibu_Data_Analyst_CV.pdf" download>Download resume (PDF)</a>
  <div id="toast" class="toast" role="status" aria-live="polite"></div>
  <button id="backToTop" class="back-to-top" type="button" aria-label="Back to top">
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="18 15 12 9 6 15"/></svg>
  </button>
  <script type="module" src="/js/main.js"></script>
</body>
</html>
`;
}

const breadcrumbHtml = (items) =>
  `<nav class="breadcrumb container" aria-label="Breadcrumb"><ol>${items
    .map(([n, p], i) => (i === items.length - 1 ? `<li aria-current="page">${esc(n)}</li>` : `<li><a href="${p}">${esc(n)}</a></li>`))
    .join('')}</ol></nav>`;

const contactBlock = (id = 'contact') => `
    <section id="${id}" class="container">
      <div class="contact-card">
        <h2 class="contact-title">Contact Akhil Shibu</h2>
        <p class="contact-desc">Hiring a data analyst or business analyst, or need a freelance Power BI or Excel dashboard? Email is the fastest way to connect.</p>
        <div class="contact-meta">
          <span>${PERSON.email}</span>
          <span>Thiruvananthapuram, Kerala, India</span>
        </div>
        <div class="hero-actions" style="justify-content:center;">
          <a class="btn btn-primary" href="mailto:${PERSON.email}">Send Email</a>
          <button type="button" class="btn btn-secondary" id="copyEmailBtn">Copy Email Address</button>
          <a class="btn btn-ghost" href="${PERSON.linkedin}" target="_blank" rel="me noopener noreferrer">LinkedIn</a>
          <a class="btn btn-ghost" href="${PERSON.github}" target="_blank" rel="me noopener noreferrer">GitHub</a>
        </div>
      </div>
    </section>`;

const faqHtml = (faqs) =>
  `<div class="faq-list">\n${faqs
    .map((f) => {
      const words = f.a.split(/\s+/).length;
      if (words < 35 || words > 65) warns.push(`FAQ answer ${words} words: ${f.q}`);
      return `        <details class="faq-item">
          <summary class="faq-trigger"><span>${esc(f.q)}</span><span class="faq-icon" aria-hidden="true">+</span></summary>
          <div class="faq-content">
            <p>${esc(f.a + (f.more ? ' ' + f.more : ''))}</p>${f.link ? `
            <p>Related: <a href="${f.link[0]}">${esc(f.link[1])}</a></p>` : ''}
          </div>
        </details>`;
    })
    .join('\n')}\n      </div>`;

/* ------------------------------ figures ------------------------------ */
function pipelineSvg(steps, label) {
  const w = 160, gap = 24, h = 84;
  const total = steps.length * w + (steps.length - 1) * gap;
  const boxes = steps
    .map((s, i) => {
      const x = i * (w + gap);
      return `<g><rect x="${x}" y="8" width="${w}" height="${h - 16}" rx="10" fill="#f0f9ff" stroke="#0284c7" stroke-width="1.5"/><text x="${x + w / 2}" y="${h / 2 + 3}" text-anchor="middle" font-size="13" font-weight="600" fill="#0f172a">${esc(s)}</text>${i < steps.length - 1 ? `<path d="M${x + w + 4} ${h / 2} h${gap - 8}" stroke="#0284c7" stroke-width="2" marker-end="url(#a)"/>` : ''}</g>`;
    })
    .join('');
  return `<figure class="case-figure"><div class="figure-scroll"><svg viewBox="0 0 ${total} ${h}" width="${total}" height="${h}" role="img" aria-label="${esc(label)}" xmlns="http://www.w3.org/2000/svg"><defs><marker id="a" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0L8 4L0 8z" fill="#0284c7"/></marker></defs>${boxes}</svg></div><figcaption>${esc(label)}</figcaption></figure>`;
}

// Verified headline findings from the reconciled 2020–2025 Kerala Police district-wise dataset (114 rows).
function keralaFigure() {
  const label = 'Verified findings from 6 years (2020–2025) of Kerala Police PDF reports: accidents grew +79% while deaths grew +25%, top 5 districts account for 39% of crashes, and Palakkad leads with 12.3 deaths per 100 accidents.';
  return `<figure class="case-figure"><svg viewBox="0 0 660 124" width="660" height="124" role="img" aria-label="${esc(label)}" xmlns="http://www.w3.org/2000/svg">
    <rect x="0" y="0" width="210" height="114" rx="10" fill="#f0f9ff" stroke="#0284c7"/><text x="105" y="54" text-anchor="middle" font-size="30" font-weight="800" fill="#0284c7">+79% / +25%</text><text x="105" y="84" text-anchor="middle" font-size="12" fill="#334155">accidents vs. deaths (2020&#8211;2025)</text>
    <rect x="225" y="0" width="210" height="114" rx="10" fill="#f0fdfa" stroke="#0f766e"/><text x="330" y="54" text-anchor="middle" font-size="32" font-weight="800" fill="#0f766e">39%</text><text x="330" y="84" text-anchor="middle" font-size="12" fill="#334155">of all accidents in top 5 districts</text>
    <rect x="450" y="0" width="210" height="114" rx="10" fill="#eef2ff" stroke="#1d4ed8"/><text x="555" y="54" text-anchor="middle" font-size="30" font-weight="800" fill="#1d4ed8">12.3 / 100</text><text x="555" y="84" text-anchor="middle" font-size="12" fill="#334155">Palakkad fatality rate (#1 rank)</text>
  </svg><figcaption>${esc(label)}</figcaption></figure>`;
}

function bikeSalesFigure() {
  const label = 'Interactive Microsoft Excel dashboard for Bike Sales Analysis (1,000 Kaggle customer records, 56,360,000 total income): Pivot Charts for Commute Distance, Gender, Vehicle Ownership, Education, Region, plus interactive Commute and Age slicers.';
  return `<figure class="case-figure">
    <img src="/assets/bike-sales-dashboard-full.webp" alt="Bike Sales Microsoft Excel Dashboard built by Akhil Shibu showing 1,000 records, 56,360,000 total income, North America 57% income share, Pacific 22%, and commute distance charts" width="1200" height="639" loading="lazy" decoding="async">
    <figcaption>${esc(label)}</figcaption>
  </figure>`;
}

/* ------------------------------ pages ------------------------------ */
const projectCard = (p, i) => `
        <article class="project-card flagship reveal">
          <a class="project-thumb" href="/projects/${p.slug}/" tabindex="-1" aria-hidden="true">
            <img src="/assets/thumb-${p.slug}-640.webp" srcset="/assets/thumb-${p.slug}-320.webp 320w, /assets/thumb-${p.slug}-640.webp 640w" sizes="(max-width: 980px) 92vw, 380px" width="640" height="360" loading="lazy" decoding="async" alt="${esc(p.short)} case study preview">
          </a>
          <div class="project-body">
            <div class="project-badge-row">
              <span class="project-category">0${i + 1} &middot; ${esc(p.category)}</span>
              <span class="project-status ${p.repo ? 'status-completed' : p.repoStatus === 'Soon to be live' ? 'status-soon' : 'status-prerelease'}">${esc(p.repoStatus)}</span>
            </div>
            <h3 class="project-title"><a href="/projects/${p.slug}/">${esc(p.name)}</a></h3>
            <p class="project-summary">${esc(p.summary)}</p>
            <ul class="metric-row" aria-label="Outcomes">${p.metrics.map(([v, l]) => `<li><strong>${esc(v)}</strong><span>${esc(l)}</span></li>`).join('')}</ul>
          </div>
          <div class="project-foot">
            <div class="tech-pills">${p.tools.map((t) => `<span class="tech-pill">${esc(t)}</span>`).join('')}</div>
            <div class="project-links">
              <a class="btn btn-sm btn-primary" href="/projects/${p.slug}/">Case study<span class="sr-only">: ${esc(p.short)}</span></a>${p.repo ? `
              <a class="btn btn-sm btn-secondary" href="${p.repo}" target="_blank" rel="noopener noreferrer">${esc(p.repoLabel)}<span class="sr-only"> for ${esc(p.short)} (opens in a new tab)</span></a>` : p.repoStatus === 'Soon to be live' ? `
              <span class="btn btn-sm btn-soon" aria-disabled="true">Soon to be live</span>` : ''}
            </div>
          </div>
        </article>`;

const starSvg = '<svg viewBox="0 0 24 24" width="18" height="18" fill="#f59e0b" stroke="#d97706" stroke-width="1.2" aria-hidden="true" focusable="false"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>';

const reviewCard = (r) => {
  const initials = r.name.split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase();
  return `
        <article class="review-card reveal">
          <div class="review-top">
            <div class="review-stars" role="img" aria-label="Rated ${r.rating} out of 5 stars">
              ${starSvg.repeat(r.rating)}
              <span class="review-score">${r.rating}.0 / 5.0</span>
            </div>
            <div class="review-badges">
              <span class="project-category">${esc(r.clientLabel)}</span>
              <span class="project-status status-completed">${esc(r.deliveryBadge)}</span>
            </div>
          </div>
          <h3 class="review-title">${esc(r.projectTitle)}</h3>
          <blockquote class="review-quote">
            <p>&ldquo;${esc(r.summary)}&rdquo;</p>
          </blockquote>
          <div class="tech-pills">${r.scope.map((s) => `<span class="tech-pill">${esc(s)}</span>`).join('')}</div>
          <footer class="review-author">
            <span class="review-avatar" aria-hidden="true">${esc(initials)}</span>
            <div class="review-author-info">
              <strong>${esc(r.name)}</strong>
              <span class="review-role">${esc(r.clientRole)}</span>
            </div>
          </footer>
        </article>`;
};

const icon = (d) => `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${d}</svg>`;
const ICONS = {
  target: icon('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/>'),
  search: icon('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'),
  clean: icon('<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/>'),
  transform: icon('<path d="M4 7h12l-3-3M20 17H8l3 3"/>'),
  database: icon('<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/>'),
  chart: icon('<path d="M5 20V11M11 20V4M17 20v-6M3 20h18"/>'),
  diagnose: icon('<path d="M7 3v6a4 4 0 0 0 8 0V3M5 3h4M13 3h4M11 13v2a4 4 0 0 0 8 0v-1"/><circle cx="19" cy="12" r="2"/>'),
  flag: icon('<path d="M5 21V4M5 4h12l-2.5 4L17 12H5"/>'),
};

const WORKFLOW = [
  ['01 &middot; UNDERSTAND', 'Business Objective', 'Clarify stakeholder KPIs, decision bottlenecks, and success criteria.', 'target'],
  ['02 &middot; INSPECT', 'Schema &amp; Quality', 'Audit raw schemas, data types, cardinality, nulls, and duplicates.', 'search'],
  ['03 &middot; CLEAN', 'Validation', 'Apply validation rules, reconcile totals, and isolate outliers.', 'clean'],
  ['04 &middot; TRANSFORM', 'Feature Engineering', 'Build calculated metrics, time lags, and star schemas.', 'transform'],
  ['05 &middot; ANALYZE', 'SQL &amp; Modeling', 'Run multi-level aggregations, window ranks, and variance checks.', 'database'],
  ['06 &middot; VISUALIZE', 'BI Dashboarding', 'Build interactive dashboards with slicers and drill-downs.', 'chart'],
  ['07 &middot; DIAGNOSE', 'Root Cause', 'Separate volume effects from structural severity or segment shifts.', 'diagnose'],
  ['08 &middot; ACT', 'Recommendation', 'Turn findings into prioritized operational decisions.', 'flag'],
];

const CERTS = CERTIFICATES.map((c) => [c.title, c.issuer]);

function homePage() {
  const page = PAGES.home;
  const graph = [websiteNode(), webPageNode(page, 'WebPage', ['.speakable-text', '.entity-statement']), personNode()];
  const hero = `
  <main id="mainContent">
    <section id="home" class="hero-section container">
      <div class="hero-grid">
        <div class="hero-content">
          <div class="hero-status-pill"><span class="pulse-indicator"></span><span>MCA 2026 (CGPA 8.48) &middot; Open to Data Analyst &amp; Business Analyst roles</span></div>
          <h1 class="hero-title">${PERSON.name} <span class="accent-text">&mdash; Data Analyst &amp; Power BI Portfolio</span></h1>
          <p class="hero-value speakable-text">I turn messy public and commercial datasets into reconciled SQL models, automated Python pipelines, and interactive Power BI and Excel dashboards.</p>
          <ul class="hero-stats" aria-label="Portfolio highlights">
            <li><strong>6 Years</strong><span>Kerala Police PDFs reconciled</span></li>
            <li><strong>200,000</strong><span>rows tested in DataSentrix</span></li>
            <li><strong>8.48 CGPA</strong><span>MCA 2026 &middot; Kerala University</span></li>
          </ul>
          <div class="hero-actions">
            <a class="btn btn-cta" href="/projects/">View case studies</a>
            <a class="btn btn-secondary" href="/assets/Akhil_Shibu_Data_Analyst_CV.pdf" download>Download resume</a>
            <a class="btn btn-ghost" href="/resume/">Online resume</a>
          </div>
          <p class="hero-description">${PERSON.bio} Read the full <a href="/about/">biography and credentials</a> or inspect the verified evidence behind each project below.</p>
          <p class="hero-location"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="display:inline-block;vertical-align:-2px;margin-right:4px;"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>Thiruvananthapuram, Kerala, India &middot; Open to Technopark, Infopark Kochi, pan-India, and remote roles &middot; <a href="/freelance/">Available for freelance data analyst &amp; business analyst projects</a></p>
        </div>

        <div class="hero-visual">
          <figure class="hero-photo">
            <picture>
              <source type="image/webp" srcset="/assets/akhil-profile-250.webp 250w, /assets/akhil-profile-500.webp 500w" sizes="(max-width: 980px) 240px, 380px">
              <img src="/assets/akhil-profile-500.jpg" alt="Portrait of Akhil Shibu, fresher data analyst and Power BI specialist from Kerala" width="500" height="625" fetchpriority="high" decoding="async">
            </picture>
          </figure>
          <a class="hero-findings" href="/projects/kerala-road-accident-analysis/">
            <span class="hf-tag">Featured case study &middot; Kerala Police (2020&ndash;2025)</span>
            <span class="hf-grid"><span><strong>+79% / +25%</strong>accidents vs. deaths</span><span><strong>12.3 / 100</strong>Palakkad fatality rate</span></span>
            <span class="hf-link">Read road accident case study &rarr;</span>
          </a>
        </div>
      </div>
    </section>

    <section class="glance container" aria-labelledby="glanceTitle">
      <h2 id="glanceTitle" class="sr-only">At a glance</h2>
      <dl class="glance-grid reveal">
        <div><dt>Location</dt><dd>Thiruvananthapuram, Kerala &middot; open to relocation</dd></div>
        <div><dt>Availability</dt><dd>Full-time, trainee, hybrid &amp; remote roles</dd></div>
        <div><dt>Core stack</dt><dd>Power BI &middot; SQL &middot; Python &middot; Excel</dd></div>
        <div><dt>Education</dt><dd>MCA (8.48 CGPA) &middot; BCA (7.4) &middot; Kerala University</dd></div>
      </dl>
      <div class="cert-row reveal">
        <span class="cert-label">Certificates &amp; Credentials</span>
        <ul class="cert-list">${CERTS.map(([t, by]) => `<li><strong>${esc(t)}</strong><span>${esc(by)}</span></li>`).join('')}</ul>
        <a class="cert-link" href="/about/#credentials">Full credentials &rarr;</a>
      </div>
    </section>

    <section id="projects" class="container">
      <div class="section-header">
        <span class="section-tag">Case Studies</span>
        <h2 class="section-title">Featured data analytics projects</h2>
        <p class="section-desc">Three end-to-end projects documenting the source dataset, cleaning pipeline, formulas, and verified results.</p>
      </div>
      <div class="projects-grid">${PROJECTS.map(projectCard).join('')}
      </div>
      <p class="more-link"><a href="/projects/">Compare all case studies &rarr;</a> &middot; <a href="/articles/">Read technical walkthroughs &rarr;</a></p>
    </section>

    <section id="client-reviews" class="container">
      <div class="section-header">
        <span class="section-tag">Freelance &amp; Client Feedback</span>
        <h2 class="section-title">Freelance data analyst &amp; business analyst services</h2>
        <p class="section-desc">Freelance data cleaning, EDA, statistical analysis, business analysis, and interactive Power BI dashboards, delivered on schedule and rated 5/5 by the first client.</p>
      </div>
      <div class="reviews-grid">${CLIENT_REVIEWS.map(reviewCard).join('')}
      </div>
      <p class="more-link"><a href="/freelance/">View freelance services &amp; engagement process &rarr;</a></p>
    </section>

    <section id="matrix" class="container matrix-section">
      <div class="matrix-grid">
        <div class="section-header">
          <span class="section-tag">Interactive</span>
          <h2 class="section-title">Explore project metrics in 3D</h2>
          <p class="section-desc">Portfolio KPIs rendered on demand in WebGL (bars, surface, and pipeline views) so initial page load stays fast.</p>
        </div>
        <aside class="v3d-card" aria-label="Interactive 3D data visualizer">
          <div class="v3d-header">
            <span class="v3d-badge"><span class="pulse-indicator"></span>3D Analytical Matrix</span>
            <div class="v3d-modes" hidden id="v3dModes">
              <button type="button" class="v3d-mode-btn active" data-mode="bars">Data Bars</button>
              <button type="button" class="v3d-mode-btn" data-mode="terrain">Surface</button>
              <button type="button" class="v3d-mode-btn" data-mode="network">Pipeline</button>
            </div>
          </div>
          <div class="v3d-canvas-wrap">
            <div id="v3dCanvasContainer" class="v3d-canvas-container">
              <div class="v3d-poster" id="v3dPoster">
                <svg viewBox="0 0 320 200" aria-hidden="true" focusable="false"><g fill="#2563EB"><rect x="40" y="110" width="30" height="60" rx="3" opacity=".55"/><rect x="85" y="80" width="30" height="90" rx="3" opacity=".7"/><rect x="130" y="50" width="30" height="120" rx="3"/><rect x="175" y="95" width="30" height="75" rx="3" opacity=".7"/><rect x="220" y="65" width="30" height="105" rx="3" fill="#0D9488"/></g><line x1="25" y1="170" x2="295" y2="170" stroke="#cbd5e1" stroke-width="2"/></svg>
                <button type="button" class="btn btn-sm btn-secondary" id="v3dLoadBtn">Load interactive 3D view</button>
              </div>
            </div>
            <div id="v3dTooltip" class="v3d-tooltip"></div>
          </div>
          <div class="v3d-footer"><span>Drag to rotate &middot; Hover to inspect</span><span style="color:var(--accent-primary)">WebGL</span></div>
        </aside>
      </div>
    </section>

    <section id="skills" class="container">
      <div class="section-header">
        <span class="section-tag">Capabilities</span>
        <h2 class="section-title">Technical &amp; business analytics stack</h2>
        <p class="section-desc">Applied across PDF extraction, automated ETL validation, star-schema modeling, dashboarding, and QA testing.</p>
      </div>
      <div class="skills-grid skills-grid--four">
        <div class="skill-card"><h3>Data analytics &amp; hygiene</h3><div class="skill-tags">${['Data cleaning', 'Schema validation', 'Exploratory analysis (EDA)', 'Z-score outlier detection', 'KPI design', 'Variance analysis', 'Statistical analysis', 'Data storytelling', 'Data modeling', 'ETL pipelines'].map((t) => `<span class="skill-tag">${t}</span>`).join('')}</div></div>
        <div class="skill-card"><h3>Business intelligence</h3><div class="skill-tags">${['Power BI', 'DAX measures', 'Star-schema modeling', 'KPI cards', 'Slicers & drill-downs', 'Power Query', 'Excel Pivot Tables', 'Advanced Excel', 'Excel dashboards', 'VLOOKUP & XLOOKUP'].map((t) => `<span class="skill-tag">${t}</span>`).join('')}</div></div>
        <div class="skill-card"><h3>Languages &amp; databases</h3><div class="skill-tags">${['SQL (PostgreSQL, MySQL, SQLite)', 'SQL joins & subqueries', 'CTEs & window functions', 'Python for data analysis', 'Pandas & NumPy', 'Matplotlib & ECharts', 'Django'].map((t) => `<span class="skill-tag">${t}</span>`).join('')}</div></div>
        <div class="skill-card"><h3>Business analysis &amp; QA</h3><div class="skill-tags">${['Requirements gathering', 'Stakeholder reporting', 'MIS reporting', 'Root-cause analysis', 'Manual & functional testing', 'REST API testing (Postman)', 'Defect documentation', 'UAT', 'Google Sheets', 'Git & GitHub'].map((t) => `<span class="skill-tag">${t}</span>`).join('')}</div></div>
      </div>
    </section>

    <section id="workflow" class="container">
      <div class="section-header">
        <span class="section-tag">Methodology</span>
        <h2 class="section-title">How raw data becomes a decision</h2>
        <p class="section-desc">Every project follows the same eight-step audit trail, from business objective to source-reconciled recommendation.</p>
      </div>
      <ol class="stepper">${WORKFLOW.map(([n, t, d, ic]) => `<li class="step reveal"><span class="step-icon">${ICONS[ic]}</span><div class="step-num">${n}</div><div class="step-title">${t}</div><div class="step-desc">${d}</div></li>`).join('')}</ol>
    </section>

    <section id="faq-teaser" class="container">
      <div class="section-header">
        <span class="section-tag">Technical &amp; Hiring Q&amp;A</span>
        <h2 class="section-title">Selected questions</h2>
      </div>
      ${faqHtml(HOME_FAQS)}
      <p class="more-link"><a href="/faq/">Read all 12 technical &amp; hiring FAQs plus the analytics glossary &rarr;</a></p>
    </section>
${contactBlock()}
  </main>`;
  const redirect = `  <script>
    // Legacy single-page hash anchors redirect cleanly to dedicated pages.
    (function(){var m={'#about':'/about/','#faq':'/faq/','#credentials':'/about/#credentials'};var t=m[location.hash];if(t)location.replace(t);})();
  </script>
`;
  return head(page, { graph, preload: `  <link rel="preload" as="image" type="image/webp" href="/assets/akhil-profile-500.webp" imagesrcset="/assets/akhil-profile-250.webp 250w, /assets/akhil-profile-500.webp 500w" imagesizes="(max-width: 980px) 240px, 380px" fetchpriority="high">\n` }).replace('</head>', redirect + '</head>') + header('/') + hero + footer();
}

function aboutPage() {
  const page = PAGES.about;
  const bc = [['Home', '/'], ['About', '/about/']];
  const graph = [
    websiteNode(),
    { ...webPageNode(page, 'ProfilePage', ['.speakable-text', '.entity-statement']), mainEntity: { '@id': url('/#akhil') } },
    personNode(),
    crumbs(bc),
  ];
  const body = `
  <main id="mainContent">
    ${breadcrumbHtml(bc)}
    <section class="container about-intro">
      <div class="section-header">
        <span class="section-tag">Profile</span>
        <h1 class="section-title">About Akhil Shibu</h1>
        <p class="section-desc">${PERSON.bio}</p>
      </div>
      <div class="about-grid">
        <aside class="profile-card">
          <div class="profile-img-wrap">
            <picture>
              <source type="image/webp" srcset="/assets/akhil-profile-250.webp 250w, /assets/akhil-profile-500.webp 500w" sizes="250px">
              <img src="/assets/akhil-profile-500.jpg" alt="Portrait of Akhil Shibu, data analyst and Power BI specialist from Kerala" width="250" height="312" class="profile-img" fetchpriority="high" decoding="async">
            </picture>
          </div>
          <h2 class="profile-name">${PERSON.name}</h2>
          <p class="profile-role">${PERSON.role}</p>
          <div class="profile-meta">
            <div class="profile-meta-item"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="display:inline-block;vertical-align:-2px;margin-right:6px;"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg><span>Chirayinkeezhu, Thiruvananthapuram, Kerala</span></div>
            <div class="profile-meta-item"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="display:inline-block;vertical-align:-2px;margin-right:6px;"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg><span>MCA (CGPA 8.48) &middot; BCA (CGPA 7.4)</span></div>
            <div class="profile-meta-item"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="display:inline-block;vertical-align:-2px;margin-right:6px;"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg><span>Open to full-time, trainee, freelance &amp; remote</span></div>
          </div>
          <div class="profile-actions"><a class="btn btn-sm btn-primary" href="/assets/Akhil_Shibu_Data_Analyst_CV.pdf" download>Download resume (PDF)</a> <a class="btn btn-sm btn-secondary" href="/resume/">View online resume</a></div>
        </aside>
        <div class="prose">
          <h2>Who is Akhil Shibu?</h2>
          <p class="answer-box speakable-text">${esc(PERSON.whoIsAkhil)}</p>
          <p>Combining postgraduate computer applications training (MCA 2026, CGPA 8.48; BCA 2024, CGPA 7.4) with hands-on software engineering and QA internships in Thiruvananthapuram, Akhil approaches analytics with engineering rigor: reconciling raw source files line by line, automating validation checks in Python and SQL, and surfacing stakeholder decisions cleanly in Power BI and Excel.</p>

          <div class="table-wrap"><table class="facts-table">
            <caption>Akhil Shibu &mdash; Profile &amp; Career Quick Facts</caption>
            <tbody>
              <tr><th scope="row">Full name</th><td><strong>Akhil Shibu</strong> (also referred to as <em>Akhil</em>)</td></tr>
              <tr><th scope="row">Portfolio site</th><td><a href="/">Akhil Insights</a> (${DOMAIN})</td></tr>
              <tr><th scope="row">Target roles</th><td>${esc(PERSON.targetRoles.join(', '))}</td></tr>
              <tr><th scope="row">Core stack</th><td>SQL (PostgreSQL, MySQL, SQLite), Power BI (DAX, Star Schema), Microsoft Excel (Power Query, Pivot Tables, XLOOKUP), Python (Pandas, NumPy, Matplotlib, Django)</td></tr>
              <tr><th scope="row">Education</th><td>MCA (2024&ndash;2026, CGPA 8.48) &amp; BCA (2021&ndash;2024, CGPA 7.4), CHMM College for Advanced Studies, University of Kerala</td></tr>
              <tr><th scope="row">Base location</th><td>Chirayinkeezhu, Thiruvananthapuram, Kerala, India</td></tr>
              <tr><th scope="row">Open to</th><td>${esc(PERSON.targetLocations.join(', '))}</td></tr>
              <tr><th scope="row">Verified links</th><td><a href="${PERSON.linkedin}" rel="me noopener noreferrer" target="_blank">LinkedIn</a> &middot; <a href="${PERSON.github}" rel="me noopener noreferrer" target="_blank">GitHub</a> &middot; <a href="/resume/">ATS Resume</a></td></tr>
            </tbody>
          </table></div>

          <h2>Professional Experience</h2>
          ${EXPERIENCE.map((e) => `
          <div style="margin-bottom:1.5rem;">
            <h3 style="margin-bottom:0.25rem;">${esc(e.role)} &mdash; ${esc(e.company)}</h3>
            <p style="font-size:0.875rem;color:var(--text-muted);margin-bottom:0.5rem;">${esc(e.period)} &middot; ${esc(e.location)}</p>
            <ul class="principles">
              ${e.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}
            </ul>${e.repo ? `
            <p style="font-size:0.875rem;"><a href="${e.repo}" target="_blank" rel="noopener noreferrer">${esc(e.repoLabel)} &rarr;</a></p>` : ''}
          </div>
          `).join('')}

          <h2>Guiding Analytical Principles</h2>
          <ul class="principles">
            <li><strong>Reconcile against source first.</strong> Every aggregated KPI must tie back to raw records—whether six years of Kerala Police PDFs or a 200,000-row upload.</li>
            <li><strong>Separate volume from rate.</strong> Raw counts hide high-severity outliers like Palakkad (12.3 deaths per 100 crashes despite ranking 6th in volume).</li>
            <li><strong>Automate repeatable quality rules.</strong> Codify schema checks, deduplication, and Z-score flagging in Python and SQL rather than one-off manual edits.</li>
          </ul>
          <p class="more-link">Looking for methodology details? Explore the <a href="/projects/">case studies</a>, <a href="/articles/">technical articles</a>, or <a href="/faq/">FAQ &amp; analytics glossary</a>.</p>
        </div>
      </div>
    </section>

    <section id="credentials" class="container">
      <div class="section-header"><h2 class="section-title">Education &amp; Certificates</h2></div>
      ${EDUCATION.map((ed) => `
      <div class="credential-main" style="margin-bottom:1.25rem;">
        <h3>${esc(ed.degree)}</h3>
        <p class="cred-sub">${esc(ed.institution)} &middot; ${esc(ed.period)} &middot; <strong>Overall CGPA: ${esc(ed.cgpa)}</strong></p>
        <p>${esc(ed.details)}</p>
      </div>
      `).join('')}
      <div class="table-wrap"><table>
        <caption>Certificates &amp; Achievements</caption>
        <thead><tr><th>Certificate / Event</th><th>Issuer</th><th>Type</th></tr></thead>
        <tbody>
          ${CERTIFICATES.map((c) => `<tr><td><strong>${esc(c.title)}</strong></td><td>${esc(c.issuer)}</td><td>${esc(c.type)}</td></tr>`).join('')}
        </tbody></table></div>
    </section>
${contactBlock()}
  </main>`;
  return head(page, { graph, ogType: 'profile', preload: `  <link rel="preload" as="image" type="image/webp" href="/assets/akhil-profile-500.webp" imagesrcset="/assets/akhil-profile-250.webp 250w, /assets/akhil-profile-500.webp 500w" imagesizes="250px" fetchpriority="high">\n` }) + header('/about/') + body + footer();
}

function projectsIndex() {
  const page = PAGES.projects;
  const bc = [['Home', '/'], ['Projects', '/projects/']];
  const graph = [
    websiteNode(),
    { ...webPageNode(page, 'CollectionPage'), mainEntity: { '@id': url('/projects/') + '#list' } },
    personNode(),
    crumbs(bc),
    {
      '@type': 'ItemList',
      '@id': url('/projects/') + '#list',
      name: 'Data analytics case studies by Akhil Shibu',
      itemListElement: PROJECTS.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.name, url: url(`/projects/${p.slug}/`) })),
    },
  ];
  const body = `
  <main id="mainContent">
    ${breadcrumbHtml(bc)}
    <section class="container">
      <div class="section-header">
        <span class="section-tag">Case Studies</span>
        <h1 class="section-title">Data analytics case studies &amp; deliverables</h1>
        <p class="section-desc">Each case study documents the underlying data source, cleaning methodology, SQL/DAX/Python patterns, verified findings, and repository status.</p>
      </div>
      <div class="projects-grid">${PROJECTS.map(projectCard).join('')}
      </div>
      <h2 class="sub-title">Which case study should you read first?</h2>
      <div class="table-wrap"><table>
        <thead><tr><th>Focus Area</th><th>Recommended Case Study</th><th>Key Evidence</th></tr></thead>
        <tbody>
          <tr><td>PDF cleaning, SQL window functions &amp; Power BI</td><td><a href="/projects/kerala-road-accident-analysis/">Road Accident Analytics (2020&ndash;2025)</a></td><td>114-row reconciled Kerala Police dataset; +79% crashes vs. +25% deaths; Palakkad 12.3/100</td></tr>
          <tr><td>Python ETL, data quality &amp; Django web platform</td><td><a href="/projects/datasentrix/">DataSentrix Platform</a></td><td>200,000-row dataset tested for duplicates, nulls, and Z-score outliers vs. benchmark tool</td></tr>
          <tr><td>Excel dashboards, Power Query &amp; downloadable workbook</td><td><a href="/projects/bike-sales-dashboard/">Bike Sales Analysis</a></td><td>Public GitHub repo + .xlsx file; 1,000 Kaggle rows (56.36M income); North America 57%, Bachelors 31%</td></tr>
        </tbody></table></div>
      <p class="more-link">Want code walkthroughs? Read the <a href="/articles/">SQL &amp; Power BI articles</a> or inspect the <a href="/faq/">FAQ &amp; glossary</a>.</p>
    </section>
  </main>`;
  return head(page, { graph }) + header('/projects/') + body + footer();
}

const CASES = {
  'kerala-road-accident-analysis': {
    h1: 'Kerala Road Accident Analytics (2020–2025): SQL & Power BI',
    answer:
      'This case study extracts and reconciles six years (2020–2025) of official Kerala Police district-wise road accident PDFs into a 114-row structured dataset. Using Python, SQL window functions, and Power BI, it shows accidents rose 79% while deaths rose only 25%, the top 5 districts hold 39% of crashes, and Palakkad has the highest fatality rate (12.3 per 100) despite ranking sixth in volume.',
    facts: [
      ['Role', 'Data Analyst (end-to-end solo project)'],
      ['Period', '09/2026 – 10/2026'],
      ['Primary Source', `<a href="https://keralapolice.gov.in/road-accidents" target="_blank" rel="noopener noreferrer">Kerala Police Official Road Accident Statistics</a> (2020–2025 district-wise PDFs)`],
      ['Reconciled Dataset', '114 district-year rows (6 years reconciled line-by-line against source totals)'],
      ['Stack', 'Python (Pandas), SQL (CTEs, Window Functions), Power BI (DAX, Maps), Microsoft Excel'],
      ['Code Status', 'Private / Pre-Release — complete SQL, DAX, and reconciliation workflow documented below'],
    ],
    problem:
      'Annual road-accident statistics published by Kerala Police arrive as multi-year PDF reports with inconsistent City vs. Rural police district naming across years. Relying solely on raw crash counts channels safety budgets toward high-volume urban hubs while overlooking corridors where each crash is far deadlier.',
    method: [
      'Downloaded six annual district-wise Kerala Police road accident PDF reports covering 2020 through 2025.',
      'Extracted tabular figures in Python (Pandas) and Microsoft Excel, normalizing inconsistent district names across years into a unified 114-row district-year table.',
      'Reconciled every yearly and district total directly against official Kerala Police PDF totals to confirm zero dropped or duplicated rows.',
      'Authored SQL CTEs and <code>RANK() OVER</code> window functions to rank districts simultaneously by total accident volume and by fatality rate per 100 accidents.',
      'Modeled facts and dimensions in Power BI with explicit DAX measures (KPI cards, YoY trends, geographic district map, and interactive drill-downs) to guide enforcement and awareness priorities.',
    ],
    results: [
      ['Six-year accident growth (2020 to 2025)', '+79%'],
      ['Six-year fatality growth (2020 to 2025)', '+25%'],
      ['Top 5 districts share of total accidents', '39%'],
      ['Highest fatality rate district (Palakkad)', '12.3 deaths per 100 accidents (#1 lethality, #6 volume)'],
      ['Reconciled structured records', '114 district-year rows (6 years, 100% total reconciliation)'],
    ],
    figure: keralaFigure(),
    extra: `<h2>How is "Fatality Rate per 100 Accidents" defined?</h2>
      <p><strong>Fatality Rate per 100 Accidents</strong> measures crash lethality independent of traffic volume: <code>(Total Deaths / Total Accidents) * 100</code>. Comparing this rate against total crash rank revealed why <strong>Palakkad</strong> recorded Kerala's highest fatality rate (<strong>12.3 per 100</strong>) despite sitting <strong>6th in total accident volume</strong>—signaling severe highway crash dynamics that volume-only reporting hides.</p>

      <h2>Dataset structure, schema &amp; reconciliation scope</h2>
      <p>Each annual Kerala Police report publishes aggregated district-level summary tables rather than individual crash incident logs. Extracting six consecutive annual PDF reports (<strong>2020–2025</strong>) and standardizing City vs. Rural jurisdiction labels across reporting years produced a clean <strong>114-row district-year table</strong>—with every annual total reconciled directly against the published source tables so zero cases or deaths were dropped or double-counted.</p>
      <div class="table-wrap"><table>
        <caption>Normalized 114-row schema specification (2020–2025)</caption>
        <thead><tr><th>Column / Metric</th><th>Type</th><th>Definition &amp; Validation Rule</th></tr></thead>
        <tbody>
          <tr><td><code>district</code></td><td>Text</td><td>Standardized Kerala Police district identifier harmonized across all 6 PDF years</td></tr>
          <tr><td><code>report_year</code></td><td>Integer</td><td>Reporting year spanning 2020 through 2025</td></tr>
          <tr><td><code>total_accidents</code></td><td>Integer</td><td>Annual reported crash count; reconciled against official state PDF totals</td></tr>
          <tr><td><code>deaths</code></td><td>Integer</td><td>Annual fatal casualties; reconciled against official state PDF totals</td></tr>
          <tr><td><code>fatality_rate_per_100</code></td><td>Decimal</td><td>Derived severity metric: <code>(deaths / total_accidents) * 100</code> (Palakkad: 12.3)</td></tr>
        </tbody>
      </table></div>

      <h2>SQL window functions &amp; Power BI DAX measures</h2>
      <pre><code>-- SQL: Side-by-side volume rank vs. fatality-rate rank (PostgreSQL / ANSI SQL)
WITH district_totals AS (
  SELECT district,
         SUM(total_accidents) AS accidents,
         SUM(deaths)          AS deaths,
         ROUND(100.0 * SUM(deaths) / NULLIF(SUM(total_accidents), 0), 1) AS fatality_rate
  FROM kerala_road_accidents
  WHERE report_year BETWEEN 2020 AND 2025
  GROUP BY district
)
SELECT district, accidents, deaths, fatality_rate,
       RANK() OVER (ORDER BY accidents DESC)     AS volume_rank,
       RANK() OVER (ORDER BY fatality_rate DESC) AS fatality_rate_rank
FROM district_totals
ORDER BY fatality_rate_rank;</code></pre>
      <pre><code>-- Power BI DAX: Explicit measures over normalized star schema
Total Accidents = SUM ( Fact_Accidents[Total_Accidents] )
Total Deaths = SUM ( Fact_Accidents[Deaths] )
Fatality Rate per 100 = DIVIDE ( [Total Deaths], [Total Accidents], 0 ) * 100</code></pre>

      <h2>Scope &amp; analytical limitations</h2>
      <ul class="principles">
        <li><strong>Aggregated annual counts:</strong> Source PDFs publish district-year totals rather than crash-level GPS coordinates or hourly timestamps.</li>
        <li><strong>Unadjusted exposure:</strong> Counts and fatality rates are not normalized by district population, road length, or vehicle-kilometers traveled.</li>
        <li><strong>2020 lockdown baseline:</strong> The +79% accident rise vs. +25% death rise from 2020 to 2025 partly reflects suppressed 2020 mobility followed by post-lockdown traffic recovery.</li>
      </ul>

      <h2>Sources &amp; technical references</h2>
      <ul class="related">
        <li>Primary data source: <a href="https://keralapolice.gov.in/road-accidents" target="_blank" rel="noopener noreferrer">Kerala Police — Road Accidents Statistics Portal</a></li>
        <li>Step-by-step SQL guide: <a href="/articles/kerala-road-accident-analysis-sql-window-functions/">How I analyzed Kerala road accident data (2020–2025) with SQL window functions</a></li>
        <li>BI guide: <a href="/articles/build-power-bi-dashboard-from-scratch/">How to build a Power BI dashboard from scratch</a> &middot; <a href="https://learn.microsoft.com/en-us/power-bi/guidance/star-schema" target="_blank" rel="noopener noreferrer">Microsoft Star Schema Guidance</a></li>
      </ul>`,
    faqs: [
      {
        q: 'Why does the Kerala road accident dataset have 114 rows?',
        a: 'Official Kerala Police annual PDFs report aggregated district-wise accident summaries rather than individual crash logs. Cleaning and standardizing six consecutive reporting years (2020 through 2025) across Kerala’s police reporting districts produces a clean 114-row district-year analytical table reconciled directly against the official state totals.',
        more: '',
      },
      {
        q: 'Why did Palakkad stand out despite ranking sixth in accident volume?',
        a: 'Palakkad recorded 12.3 deaths per 100 accidents—the highest fatality rate in Kerala across 2020–2025—even though five other districts logged more total crashes. Separating fatality rate from raw volume ensures enforcement and highway safety budgets target lethality hotspots rather than only high-density urban zones.',
        more: '',
      },
      {
        q: 'Why did accidents grow 79% from 2020 to 2025 while deaths grew 25%?',
        a: 'Traffic volume was unusually depressed during 2020 COVID-19 lockdowns and rebounded sharply through 2025 (+79% total reported accidents). Fatalities rose far more slowly (+25%), meaning overall deaths per 100 reported crashes declined even as overall road traffic and minor or injury-case reporting increased.',
        more: '',
      },
    ],
    pipeline: ['Kerala Police PDFs', 'Pandas Cleaning', '114-Row Reconciliation', 'SQL Window Ranks', 'Power BI Dashboard'],
    pipelineLabel: 'Workflow diagram: extract Kerala Police 2020–2025 PDFs, clean in Pandas, reconcile 114 rows against source totals, rank with SQL window functions, and visualize in Power BI.',
    citation: 'https://keralapolice.gov.in/road-accidents',
  },
  datasentrix: {
    h1: 'DataSentrix: Automated Python & Django Data Analytics Platform',
    answer:
      'DataSentrix is a web-based data analytics platform built with Python, Django, PostgreSQL, Pandas, ECharts, and Matplotlib. It automates dataset uploads, repeatable data-quality cleaning (duplicates, missing values, Z-score outliers), KPI summaries, interactive charts, and AI-assisted insights. It was tested on a 200,000-row dataset and verified via functional testing against an existing benchmark tool.',
    facts: [
      ['Role', 'Designer & Developer (solo portfolio project)'],
      ['Period', '01/2026 – Present'],
      ['Tech Stack', 'Python, Django, PostgreSQL, SQLite, Pandas, ECharts, Matplotlib, REST API'],
      ['Scale Tested', '200,000-row dataset with automated duplicate, null, and outlier rules'],
      ['Quality Verification', 'Functional accuracy benchmarked against an existing analytics tool'],
      ['Status', 'Soon to be live — pipeline architecture and validation logic documented below'],
    ],
    problem:
      'Commercial analytics teams repeat the same manual spreadsheet cleanup before every report—removing duplicate rows, hunting down missing primary keys, and checking extreme numeric typos. Manual edits create schema drift and cause competing dashboards to show conflicting KPIs.',
    method: [
      'Built a Django web interface supporting structured dataset uploads (CSV / Excel) backed by PostgreSQL and SQLite.',
      'Implemented deterministic Pandas data-hygiene rules: schema type verification, duplicate detection, missing-value handling, and Z-score outlier flagging.',
      'Computed automated KPI summaries alongside interactive Apache ECharts and Matplotlib visualizations plus AI-assisted narrative insights.',
      'Stress-tested ingestion and cleaning logic on a 200,000-row dataset to verify memory safety and rule determinism.',
      'Verified calculated KPIs and cleaning outputs via functional testing against an established third-party analytics tool.',
    ],
    results: [
      ['Benchmark scale tested', '200,000 rows processed end-to-end'],
      ['Automated quality rules', 'Duplicates, missing values / null keys, Z-score outliers'],
      ['Accuracy verification', 'Functional parity checked against an existing analytics tool'],
      ['Outputs generated', 'Cleaned dataset, KPI metrics, ECharts/Matplotlib visuals, AI-assisted insights'],
    ],
    figure: null,
    extra: `<h2>Automated data-quality test suite &amp; benchmark matrix</h2>
      <p>To prevent silent metric drift across large uploads, every cleaning rule was structured as an independent check and verified functionally across a <strong>200,000-row dataset</strong> against an established analytics reference tool:</p>
      <div class="table-wrap"><table>
        <caption>Five-stage functional test suite verified on 200,000 rows</caption>
        <thead><tr><th>Test Stage</th><th>Quality Condition Checked</th><th>Verification Method</th></tr></thead>
        <tbody>
          <tr><td>01 · Schema &amp; Type Check</td><td>Expected column structure and numeric type coercion before transform</td><td>Automated ingestion validation across tabular uploads</td></tr>
          <tr><td>02 · Missing &amp; Null Keys</td><td>Drops records lacking required primary keys and logs excluded count</td><td>Audit of <code>Validation Yield (%)</code> retained vs. dropped counts</td></tr>
          <tr><td>03 · Exact Deduplication</td><td>Identifies repeated rows so group counts and KPI sums never double-count</td><td>Row-count and group-sum comparison post-deduplication</td></tr>
          <tr><td>04 · Z-Score Outliers (<code>|z| &gt; 3.0</code>)</td><td>Flags statistical outliers for inspection rather than silent row deletion</td><td>Distribution check comparing mean/std before vs. after flagging</td></tr>
          <tr><td>05 · KPI &amp; Chart Parity</td><td>Summary metrics, ECharts/Matplotlib series, and DB persistence (PostgreSQL/SQLite)</td><td>End-to-end functional output check vs. existing analytics tool</td></tr>
        </tbody>
      </table></div>

      <h2>Core quality definitions &amp; validation snippet</h2>
      <ul class="principles">
        <li><strong>Z-Score Outlier Flag:</strong> <code>z = (x - μ) / σ</code>. Observations beyond <code>|z| &gt; 3.0</code> are flagged for review rather than silently erased, preserving auditability.</li>
        <li><strong>Validation Yield (%):</strong> <code>(Clean Rows Retained / Raw Uploaded Rows) * 100</code>. Logged on every run so stakeholders see exact data-quality impact.</li>
      </ul>
      <pre><code># Illustrative Pandas data-hygiene rule sequence used in DataSentrix
def run_quality_pipeline(df, key_col, numeric_col, z_threshold=3.0):
    raw_count = len(df)
    df = df.dropna(subset=[key_col]).drop_duplicates()
    std = df[numeric_col].std(ddof=0)
    if std and std &gt; 0:
        z = (df[numeric_col] - df[numeric_col].mean()) / std
        df["is_outlier"] = z.abs() &gt; z_threshold
    else:
        df["is_outlier"] = False
    yield_pct = round(100.0 * len(df) / max(raw_count, 1), 2)
    return df, {"raw_rows": raw_count, "clean_rows": len(df), "yield_pct": yield_pct}</code></pre>

      <h2>Verification scope &amp; publication status</h2>
      <p>The platform and its five-rule test suite are verified for functional accuracy on a 200,000-row dataset. Source code and live deployment are currently marked <strong>Soon to be live</strong>; sub-second runtime benchmarks are intentionally omitted until the repository and reproducible benchmark script are publicly tagged.</p>

      <h2>Technical references</h2>
      <ul class="related">
        <li>Data cleaning methodology: <a href="https://pandas.pydata.org/docs/user_guide/missing_data.html" target="_blank" rel="noopener noreferrer">Pandas Official Working with Missing Data Guide</a></li>
        <li>See the same cleaning discipline applied to public reports: <a href="/projects/kerala-road-accident-analysis/">Kerala Road Accident Analytics (2020–2025)</a></li>
      </ul>`,
    faqs: [
      {
        q: 'How was DataSentrix tested for accuracy and performance?',
        a: 'DataSentrix was tested on a 200,000-row dataset using predefined rules for duplicate detection, missing values, and statistical outliers. After automated cleaning, summary metrics and aggregated KPIs were cross-checked through functional testing against an existing analytics tool to confirm zero silent calculation drift.',
        more: '',
      },
      {
        q: 'Why does DataSentrix flag Z-score outliers instead of deleting them automatically?',
        a: 'Extreme values in business data can represent either typos or legitimate high-value transactions. Flagging rows where the absolute Z-score exceeds a threshold lets analysts inspect anomalies separately without distorting averages or silently losing real revenue records.',
        more: '',
      },
      {
        q: 'Which visualization and database technologies power DataSentrix?',
        a: 'DataSentrix uses Python and Django for the backend application, Pandas for cleaning and KPI aggregation, PostgreSQL and SQLite for structured storage, and Apache ECharts alongside Matplotlib for interactive web charts and diagnostic plots, complemented by API-driven AI-assisted insights.',
        more: '',
      },
    ],
    pipeline: ['Dataset Upload', 'Schema & Nulls', 'Dedup & Z-Score', 'Benchmark QA', 'KPIs, Charts & AI'],
    pipelineLabel: 'DataSentrix pipeline: dataset upload, schema and null checks, deduplication and Z-score outlier flagging, functional verification, and KPI/chart generation.',
    citation: 'https://pandas.pydata.org/docs/user_guide/missing_data.html',
  },
  'bike-sales-dashboard': {
    h1: 'Bike Sales Analysis: Interactive Microsoft Excel Dashboard',
    answer:
      'This Excel case study cleans and analyzes 1,000 customer records (56,360,000 total income) from the Kaggle Bike Buyers dataset using Power Query, XLOOKUP, Pivot Tables, Pivot Charts, and linked slicers. North America contributes 57% of customer income versus 22% in the Pacific region, Bachelors degree holders represent the largest buyer group (31%), and 0–1 mile commuters buy the most bikes.',
    facts: [
      ['Role', 'Data Analyst (solo portfolio project)'],
      ['Period', '08/2026 – 09/2026'],
      ['Dataset', `<a href="https://www.kaggle.com/datasets?search=bike+buyers" target="_blank" rel="noopener noreferrer">Kaggle Bike Buyers Dataset</a> (1,000 customer records · 56,360,000 total income)`],
      ['Tools', 'Microsoft Excel, Power Query, Pivot Tables, XLOOKUP, Slicers, KPI Cards'],
      ['GitHub Repo', `<a href="https://github.com/eraofemperor/Bike-Sales-Excel-Dashboard" target="_blank" rel="noopener noreferrer">github.com/eraofemperor/Bike-Sales-Excel-Dashboard</a>`],
      ['Downloadable File', `<a href="https://github.com/eraofemperor/Bike-Sales-Excel-Dashboard/blob/main/Excel%20Project%20Dataset.xlsx" target="_blank" rel="noopener noreferrer">Excel Project Dataset.xlsx (Public Workbook)</a>`],
    ],
    problem:
      'A retail sales team needs to identify which geographic regions, income brackets, commute distances, education levels, and age groups convert most strongly into bike buyers—delivered inside a portable, macro-free Microsoft Excel dashboard that managers can slice themselves.',
    method: [
      'Imported the Kaggle Bike Buyers dataset (1,000 customer rows) and removed duplicates and shorthand codes (standardizing Gender and Marital Status labels) via Power Query and clean helper columns.',
      'Used lookup formulas (<code>XLOOKUP</code>) and conditional age bucketing to segment customers across regions, education levels, and commute-distance bands.',
      'Built linked Pivot Tables and six Pivot Charts covering Commute Distance, Gender, Vehicle Ownership &amp; Income, Education, Regional Purchases, and Income by Region.',
      'Connected interactive <strong>Commute Distance</strong> and <strong>Age</strong> slicers across all Pivot Tables alongside summary KPI callout cards.',
      'Published the complete <code>.xlsx</code> workbook and live dashboard screenshot publicly on GitHub for direct recruiter inspection.',
    ],
    results: [
      ['Records & total customer income analyzed', '1,000 records · 56,360,000 total income (1,442 total car users)'],
      ['Top regional income driver', 'North America — 57% of total income'],
      ['Lowest regional income share', 'Pacific — 22% of total income'],
      ['Top vs. lowest education buyer segment', 'Bachelors 31% (highest) vs. Partial High School 8% (lowest)'],
      ['Gender split across dataset', 'Male: 511 · Female: 489'],
      ['Commute distance & age pattern', '0–1 Miles highest purchase segment; Age 30–40 peak (31.2 avg)'],
    ],
    figure: bikeSalesFigure(),
    extra: `<h2>Key commercial takeaways for marketing &amp; inventory</h2>
      <ul class="principles">
        <li><strong>Prioritize short-commute urban campaigns:</strong> Purchases peak strongly in the <code>0–1 Miles</code> band and drop steadily as commute distance rises.</li>
        <li><strong>Focus core inventory on high-converting demographics:</strong> North America drives 57% of customer income, while Bachelors degree holders (31%) and ages 30–40 (31.2 avg) lead purchase conversion.</li>
        <li><strong>Zero-macro portability:</strong> Built purely with native Excel Pivot Tables, Power Query, XLOOKUP, and slicers so any stakeholder can open the <a href="https://github.com/eraofemperor/Bike-Sales-Excel-Dashboard/blob/main/Excel%20Project%20Dataset.xlsx" target="_blank" rel="noopener noreferrer">.xlsx workbook</a> without extra BI licenses.</li>
      </ul>
      <h2>When to move from Excel to Power BI</h2>
      <p>For 1,000-row customer tables and quick executive sharing, Excel delivers instant portability. When combining multi-year PDFs, relational star schemas, and complex DAX measures, Power BI scales cleaner—see the <a href="/projects/kerala-road-accident-analysis/">Kerala Road Accident Analytics Power BI case study</a> for that workflow.</p>`,
    faqs: [
      {
        q: 'Can I download the actual Bike Sales Excel workbook?',
        a: 'Yes. Both the cleaned multi-sheet Microsoft Excel workbook (Excel Project Dataset.xlsx) and a full screenshot of the finished dashboard are publicly hosted in Akhil Shibu’s GitHub repository (github.com/eraofemperor/Bike-Sales-Excel-Dashboard) so recruiters can inspect every Pivot Table, formula, and slicer directly.',
        more: '',
      },
      {
        q: 'How do commute distance and education affect bike purchases in this dataset?',
        a: 'Across the 1,000 customer records analyzed, customers commuting 0–1 miles account for the highest volume of bike purchases, with buying declining as commute distance grows. By education level, Bachelors degree holders make up the largest share of buyers (31%) while Partial High School accounts for the smallest share (8%).',
        more: '',
      },
    ],
    pipeline: ['Kaggle CSV', 'Power Query Clean', 'XLOOKUP & Segments', 'Pivot Charts', 'Slicers & KPIs'],
    pipelineLabel: 'Excel dashboard workflow: import Kaggle Bike Buyers data, clean in Power Query, enrich with XLOOKUP and age segments, build Pivot Charts, and link interactive slicers.',
    citation: 'https://www.kaggle.com/datasets?search=bike+buyers',
  },
};

function casePage(slug) {
  const proj = PROJECTS.find((p) => p.slug === slug);
  const c = CASES[slug];
  const page = PAGES[slug];
  const bc = [['Home', '/'], ['Projects', '/projects/'], [proj.name, page.path]];
  const others = PROJECTS.filter((p) => p.slug !== slug);
  const about =
    slug === 'datasentrix'
      ? {
          '@type': 'SoftwareApplication',
          name: proj.name,
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Web',
          featureList: [
            'Schema & Data-Type Validation',
            'Null Primary-Key Removal & Validation Yield Tracking',
            'Exact Duplicate Detection',
            'Z-Score Statistical Outlier Isolation (|z| > 3.0)',
            'KPI Summaries & Interactive Apache ECharts / Matplotlib Visualizations',
            'AI-Assisted Insights',
          ],
          description: c.answer,
          citation: c.citation,
        }
      : {
          '@type': 'CreativeWork',
          name: proj.name,
          description: c.answer,
          citation: c.citation,
          ...(proj.repo ? { sameAs: proj.repo } : {}),
        };
  const graph = [
    websiteNode(),
    { ...webPageNode(page, 'WebPage', ['.answer-box', '.entity-statement']), mainEntity: { '@id': url(page.path) + '#project' } },
    personNode(),
    crumbs(bc),
    {
      '@id': url(page.path) + '#project',
      ...about,
      url: url(page.path),
      author: { '@id': url('/#akhil') },
      creator: { '@id': url('/#akhil') },
      dateModified: page.lastmod,
      keywords: [...proj.tools, ...proj.keywords].join(', '),
    },
    faqNode(page, c.faqs),
  ];
  const actionButtons = proj.repo
    ? `<p class="case-actions"><a class="btn btn-sm btn-primary" href="${proj.repo}" target="_blank" rel="noopener noreferrer">View ${esc(proj.short)} on GitHub</a>${proj.deliverableUrl ? ` <a class="btn btn-sm btn-secondary" href="${proj.deliverableUrl}" target="_blank" rel="noopener noreferrer">${esc(proj.deliverableLabel)}</a>` : ''}</p>`
    : `<p class="case-actions"><span class="project-status ${proj.repoStatus === 'Soon to be live' ? 'status-soon' : 'status-prerelease'}">${proj.repoStatus === 'Soon to be live' ? 'Status: Soon to be live' : `Repository: ${esc(proj.repoStatus)}`}</span></p>`;

  const body = `
  <main id="mainContent">
    ${breadcrumbHtml(bc)}
    <article class="container case-study">
      <header class="section-header">
        <span class="section-tag">Case Study &middot; ${esc(proj.period)}</span>
        <h1 class="section-title">${esc(c.h1)}</h1>
        <p class="answer-box speakable-text">${esc(c.answer)}</p>
      </header>
      <div class="table-wrap"><table class="facts-table"><caption>Project facts &amp; evidence</caption><tbody>${c.facts.map(([k, v]) => `<tr><th scope="row">${k}</th><td>${v}</td></tr>`).join('')}</tbody></table></div>

      <h2>What problem does this project solve?</h2>
      <p>${esc(c.problem)}</p>

      <h2>Methodology &amp; data pipeline</h2>
      <ol class="steps">${c.method.map((m) => `<li>${m}</li>`).join('')}</ol>
      ${pipelineSvg(c.pipeline, c.pipelineLabel)}

      <h2>Verified results</h2>
      <div class="table-wrap"><table><thead><tr><th>Measure</th><th>Verified Result</th></tr></thead><tbody>${c.results.map(([k, v]) => `<tr><td>${esc(k)}</td><td><strong>${esc(v)}</strong></td></tr>`).join('')}</tbody></table></div>
      ${c.figure || ''}
      ${c.extra}

      <h2>Tools &amp; deliverables</h2>
      <div class="tech-pills">${proj.tools.map((t) => `<span class="tech-pill">${esc(t)}</span>`).join('')}</div>
      ${actionButtons}

      <h2>Project FAQ</h2>
      ${faqHtml(c.faqs)}

      <h2>More case studies</h2>
      <ul class="related">${others.map((o) => `<li><a href="/projects/${o.slug}/">${esc(o.name)}</a> &mdash; ${esc(o.summary)}</li>`).join('')}
        <li><a href="/about/">About Akhil Shibu</a> &middot; <a href="/resume/">Single-page ATS resume</a></li></ul>
    </article>
  </main>`;
  return head(page, { graph, ogType: 'article' }) + header('/projects/') + body + footer();
}

function faqPage() {
  const page = PAGES.faq;
  const bc = [['Home', '/'], ['FAQ', '/faq/']];
  const graph = [
    websiteNode(),
    {
      ...webPageNode(page, 'FAQPage', ['.entity-statement']),
      mainEntity: FAQS.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a + (f.more ? ' ' + f.more : '') },
      })),
    },
    personNode(),
    crumbs(bc),
  ];
  const gloss = [
    ['Fatality rate (per 100 accidents)', 'Calculated as (Total Deaths / Total Accidents) * 100. Measures crash lethality independently of raw crash volume (e.g., Palakkad: 12.3 per 100).'],
    ['Source-total reconciliation', 'Cross-checking cleaned dataset sums against original PDF or database source totals to verify zero dropped or duplicated records.'],
    ['ETL pipeline', 'Extract, Transform, Load: a scripted workflow that ingests raw files, applies repeatable validation and cleaning rules, and loads structured reporting tables.'],
    ['Validation yield (%)', 'The percentage of uploaded raw rows that pass schema, null-key, and deduplication checks: (Clean Rows / Raw Rows) * 100.'],
    ['Z-score outlier detection', 'Number of standard deviations a value lies from the column mean: z = (x - μ) / σ. Used in DataSentrix to isolate anomalies without silent deletion.'],
    ['SQL window function', 'An analytical SQL clause such as RANK() OVER or LAG() OVER that computes rankings or period shifts across partitions without collapsing rows.'],
    ['Star schema', 'A BI data model separating numeric fact tables (accidents, sales) from descriptive dimension tables (district, year, region) for predictable DAX filtering.'],
    ['DAX measure', 'A context-aware Power BI formula (such as DIVIDE() rates or YoY growth) that recalculates dynamically for every slicer or drill-down selection.'],
    ['Power Query', 'The repeatable data-shaping engine in Microsoft Excel and Power BI used to standardize labels, filter nulls, and automate source refreshes.'],
    ['XLOOKUP & Pivot Tables', 'Excel lookup and cross-tabulation tools that join reference fields and power macro-free interactive dashboards with linked slicers.'],
  ];
  const body = `
  <main id="mainContent">
    ${breadcrumbHtml(bc)}
    <section class="container">
      <div class="section-header">
        <span class="section-tag">Technical &amp; Hiring Answers</span>
        <h1 class="section-title">Data analytics FAQ &amp; metric glossary</h1>
        <p class="section-desc">Direct, formula-backed answers on methodology, SQL, Power BI, Python ETL, verified project findings, and hiring Akhil Shibu.</p>
      </div>
      ${faqHtml(FAQS)}
      <h2 class="sub-title">Analytics &amp; metric glossary</h2>
      <dl class="glossary-grid">${gloss.map(([t, d]) => `<div class="glossary-card"><dt><dfn>${t}</dfn></dt><dd>${d}</dd></div>`).join('')}</dl>
      <p class="more-link">Inspect the underlying work: <a href="/projects/">case studies</a> &middot; <a href="/articles/">technical articles</a> &middot; <a href="/freelance/#faq">freelance FAQ</a> &middot; <a href="/about/">about Akhil Shibu</a></p>
    </section>
${contactBlock()}
  </main>`;
  return head(page, { graph }) + header('/faq/') + body + footer();
}

function resumePage() {
  const page = PAGES.resume;
  const bc = [['Home', '/'], ['Resume', '/resume/']];
  const graph = [
    websiteNode(),
    { ...webPageNode(page, 'ProfilePage'), mainEntity: { '@id': url('/#akhil') } },
    personNode(),
    crumbs(bc),
  ];
  const resumeProjects = ['datasentrix', 'kerala-road-accident-analysis', 'bike-sales-dashboard'].map((s) => PROJECTS.find((p) => p.slug === s));
  const body = `
  <main id="mainContent">
    ${breadcrumbHtml(bc)}
    <section class="container resume-page-header">
      <div class="resume-controls">
        <a class="btn btn-primary" href="/assets/Akhil_Shibu_Data_Analyst_CV.pdf" download><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="display:inline-block;vertical-align:-2px;margin-right:6px;"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>Download resume (PDF)</a>
        <button class="btn btn-secondary" onclick="window.print()" type="button"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="display:inline-block;vertical-align:-2px;margin-right:6px;"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>Print / Save PDF</button>
        <a class="btn btn-ghost" href="#contact">Contact Akhil</a>
      </div>
    </section>

    <article class="container resume-paper" id="resumeDocument">
      <header class="resume-header">
        <h1 class="resume-name">${esc(PERSON.name.toUpperCase())}</h1>
        <p class="resume-subtitle">${esc(PERSON.resumeSubtitle)}</p>
        <div class="resume-contact-lines">
          <div class="resume-contact-row">
            <a href="mailto:${PERSON.email}">${esc(PERSON.email)}</a>
            <span class="resume-sep" aria-hidden="true">|</span>
            <a href="tel:${PERSON.phoneHref}">${esc(PERSON.phone)}</a>
            <span class="resume-sep" aria-hidden="true">|</span>
            <a href="${DOMAIN}">www.akhilinsights.com</a>
          </div>
          <div class="resume-contact-row">
            <span>Chirayinkeezhu, Thiruvananthapuram, Kerala</span>
            <span class="resume-sep" aria-hidden="true">|</span>
            <a href="${PERSON.linkedin}" rel="me noopener noreferrer">linkedin.com/in/-akhilshibu</a>
            <span class="resume-sep" aria-hidden="true">|</span>
            <a href="${PERSON.github}" rel="me noopener noreferrer">github.com/eraofemperor</a>
          </div>
        </div>
      </header>

      <div class="resume-grid">
        <div class="resume-col-sidebar">
          <section class="resume-sec">
            <h2 class="resume-sec-title">SUMMARY</h2>
            <p class="resume-summary">${esc(PERSON.resumeSummary)}</p>
          </section>

          <section class="resume-sec">
            <h2 class="resume-sec-title">SKILLS</h2>
            ${SKILLS_CATEGORIES.map((s) => `<div class="resume-skill-group">
              <h3 class="resume-group-title">${esc(s.area)}:</h3>
              <p>${esc(s.skills)}</p>
            </div>`).join('\n            ')}
          </section>

          <section class="resume-sec">
            <h2 class="resume-sec-title">CERTIFICATES</h2>
            <ul class="resume-cert-list">
              ${CERTIFICATES.map((c) => `<li><strong>${esc(c.title)}:</strong> ${esc(c.issuer)}</li>`).join('\n              ')}
            </ul>
          </section>
        </div>

        <div class="resume-col-main">
          <section class="resume-sec">
            <h2 class="resume-sec-title">PROFESSIONAL EXPERIENCE</h2>
            ${EXPERIENCE.map((e) => `<div class="resume-entry">
              <div class="resume-entry-header">
                <h3 class="resume-entry-role">${esc(e.role)}</h3> <span class="resume-entry-date">${esc(e.period)}</span>
              </div>
              <div class="resume-entry-org">${esc(e.company)} &middot; ${esc(e.location)}</div>
              <ul class="resume-bullets">
                ${e.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}
              </ul>
            </div>`).join('\n            ')}
          </section>

          <section class="resume-sec">
            <h2 class="resume-sec-title">EDUCATION</h2>
            ${EDUCATION.map((ed) => `<div class="resume-entry">
              <div class="resume-entry-header">
                <h3 class="resume-entry-role">${esc(ed.degree)}</h3> <span class="resume-entry-date">${esc(ed.period)}</span>
              </div>
              <div class="resume-entry-inst">${esc(ed.institution)} &middot; <strong class="resume-nowrap">Overall CGPA: ${esc(ed.cgpa)}</strong></div>
            </div>`).join('\n            ')}
          </section>

          <section class="resume-sec">
            <h2 class="resume-sec-title">PROJECTS</h2>
            ${resumeProjects.map((p) => `<div class="resume-entry">
              <div class="resume-entry-header">
                <h3 class="resume-entry-role"><a href="/projects/${p.slug}/">${esc(p.name)}</a></h3> <span class="resume-entry-date">${esc(p.period)}</span>
              </div>
              <div class="resume-entry-tools">${esc(p.tools.join(', '))}</div>
              <ul class="resume-bullets">
                ${p.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}
              </ul>
            </div>`).join('\n            ')}
          </section>
        </div>
      </div>
    </article>

    <section class="container resume-seo-supplement" aria-labelledby="recruiterLinksHeading">
      <div class="resume-quick-bar">
        <h2 id="recruiterLinksHeading" class="resume-quick-title">Recruiter Quick Reference</h2>
        <p><strong>Availability:</strong> Open to full-time, trainee, hybrid, and remote Data Analyst, Business Intelligence, Business Analyst, Power BI, and SQL Analyst roles across Kerala (Technopark, Infopark Kochi), Bengaluru, Chennai, Hyderabad, and pan-India. Also available for <a href="/freelance/">freelance data analyst and business analyst projects</a>. Read the <a href="/about/">full biography</a>, browse <a href="/projects/">detailed case studies</a>, or check the <a href="/faq/">technical FAQ</a>.</p>
      </div>
    </section>
${contactBlock()}
  </main>`;
  return head(page, { graph, ogType: 'profile' }) + header('/resume/') + body + footer();
}

function freelancePage() {
  const page = PAGES.freelance;
  const bc = [['Home', '/'], ['Freelance', '/freelance/']];
  const serviceNode = {
    '@type': 'Service',
    '@id': url('/freelance/') + '#service',
    name: 'Freelance Data Analytics, Business Analysis & Power BI Services',
    alternateName: FREELANCE_ROLES,
    serviceType: 'Freelance Data Analysis, Business Analysis, EDA, Statistical Analysis & Power BI Dashboard Development',
    keywords: 'freelance data analyst, freelance business analyst, freelance Power BI developer, freelance Excel dashboard, freelance data cleaning, freelance EDA, hire data analyst India',
    description: page.description,
    url: url('/freelance/'),
    provider: { '@id': url('/#akhil') },
    areaServed: [
      { '@type': 'State', name: 'Kerala' },
      { '@type': 'Country', name: 'India' },
      { '@type': 'Place', name: 'Remote Worldwide' },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Analytics & BI Freelance Services',
      itemListElement: FREELANCE_SERVICES.map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: s.title, description: s.summary },
      })),
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: 5,
      reviewCount: CLIENT_REVIEWS.length,
      bestRating: 5,
      worstRating: 1,
    },
    review: CLIENT_REVIEWS.map((r) => ({
      '@type': 'Review',
      name: r.projectTitle,
      reviewBody: r.summary,
      author: { '@type': 'Person', name: r.name },
      reviewRating: { '@type': 'Rating', ratingValue: r.rating, bestRating: 5, worstRating: 1 },
    })),
  };
  const graph = [
    websiteNode(),
    { ...webPageNode(page, 'WebPage', ['.answer-box', '.entity-statement']), mainEntity: { '@id': url('/freelance/') + '#service' } },
    personNode(),
    crumbs(bc),
    serviceNode,
    faqNode(page, FREELANCE_FAQS),
  ];
  const steps = [
    ['01 &middot; SCOPE', 'Business Objective &amp; KPIs', 'Align on core business questions, source files, expected deliverables, and delivery deadline.', 'target'],
    ['02 &middot; CLEAN &amp; EDA', 'Data Hygiene &amp; Profiling', 'Audit nulls, duplicates, schemas, and distributions in Python (Pandas), SQL, or Power Query.', 'clean'],
    ['03 &middot; ANALYZE', 'Statistical &amp; BI Modeling', 'Run statistical analysis, variance diagnostics, star-schema modeling, and explicit DAX measures.', 'database'],
    ['04 &middot; DELIVER', 'Dashboard &amp; Handover', 'Reconcile totals against raw data and deliver an interactive Power BI or Excel dashboard on time.', 'flag'],
  ];
  const body = `
  <main id="mainContent">
    ${breadcrumbHtml(bc)}
    <section class="container">
      <div class="section-header">
        <span class="section-tag">Freelance Services</span>
        <h1 class="section-title">Freelance Data Analyst &amp; Business Analyst in India</h1>
        <div class="hero-status-pill" style="margin:0.25rem 0 1.1rem;"><span class="pulse-indicator"></span><span>Available for freelance projects</span></div>
        <p class="answer-box speakable-text">Akhil Shibu is a freelance data analyst and freelance business analyst based in Kerala, India. He delivers end-to-end freelance projects, from raw data cleaning, exploratory data analysis (EDA) and statistical analysis to interactive Power BI and Microsoft Excel dashboards, accurately and on time.</p>
        <div class="tech-pills" aria-label="Freelance roles">${FREELANCE_ROLES.map((r) => `<span class="tech-pill">${esc(r)}</span>`).join('')}</div>
        <div class="hero-actions">
          <a class="btn btn-cta" href="mailto:${PERSON.email}?subject=${encodeURIComponent('Freelance project enquiry')}&amp;body=${encodeURIComponent('Hi Akhil,\n\nBusiness goal:\nData available (type and size):\nDeadline:\n')}">Request a Quote by Email</a>
          <a class="btn btn-secondary" href="${PERSON.linkedin}" target="_blank" rel="me noopener noreferrer">Message on LinkedIn</a>
        </div>
      </div>

      <h2 class="sub-title" id="reviews">Client Reviews &amp; Completed Work</h2>
      <div class="reviews-grid">${CLIENT_REVIEWS.map(reviewCard).join('')}
      </div>

      <h2 class="sub-title" id="services">What I Deliver</h2>
      <div class="skills-grid skills-grid--four">
        ${FREELANCE_SERVICES.map((s) => `<div class="skill-card service-card">
          <h3>${esc(s.title)}</h3>
          <p class="service-summary">${esc(s.summary)}</p>
          <ul class="service-list">${s.deliverables.map((d) => `<li>${esc(d)}</li>`).join('')}</ul>
        </div>`).join('\n        ')}
      </div>

      <h2 class="sub-title" id="process">How a Freelance Engagement Works</h2>
      <ol class="workflow-chain">${steps.map(([n, t, d, ic]) => `<li class="workflow-step reveal"><span class="step-icon">${ICONS[ic]}</span><div class="step-num">${n}</div><div class="step-title">${t}</div><div class="step-desc">${d}</div></li>`).join('')}</ol>
      <h2 class="sub-title" id="faq">Freelance data analyst FAQ</h2>
      ${faqHtml(FREELANCE_FAQS)}
      <p class="more-link">Planning a project? Read the <a href="/articles/how-to-hire-a-freelance-data-analyst/">client checklist for hiring a freelance data analyst</a>, browse <a href="/projects/">analytics case studies</a>, or view the <a href="/resume/">single-page resume</a>.</p>
    </section>
${contactBlock()}
  </main>`;
  return head(page, { graph }) + header('/freelance/') + body + footer();
}

function articlesIndex() {
  const page = PAGES.articles;
  const bc = [['Home', '/'], ['Articles', '/articles/']];
  const graph = [
    websiteNode(),
    { ...webPageNode(page, 'CollectionPage'), mainEntity: { '@id': url('/articles/') + '#list' } },
    personNode(),
    crumbs(bc),
    {
      '@type': 'ItemList',
      '@id': url('/articles/') + '#list',
      name: 'Data analytics technical guides by Akhil Shibu',
      itemListElement: ARTICLES.map((a, i) => ({ '@type': 'ListItem', position: i + 1, name: a.h1, url: url(a.path) })),
    },
  ];
  const cards = ARTICLES.map((a) => `
        <article class="project-card project-card--plain flagship">
          <div>
            <span class="project-category">${esc(a.section)}</span>
            <h2 class="project-title" style="margin-top:0.35rem;"><a href="${a.path}">${esc(a.h1)}</a></h2>
            <p class="project-summary">${esc(a.answer)}</p>
          </div>
          <div class="project-links"><a class="btn btn-sm btn-primary" href="${a.path}">Read technical guide</a></div>
        </article>`).join('');
  const body = `
  <main id="mainContent">
    ${breadcrumbHtml(bc)}
    <section class="container">
      <div class="section-header">
        <span class="section-tag">Articles</span>
        <h1 class="section-title">Data analytics guides: SQL, Power BI &amp; career readiness</h1>
        <p class="section-desc">Answer-first technical guides backed by real project formulas, verified findings, and official documentation references.</p>
      </div>
      <div class="projects-grid">${cards}
      </div>
      <p class="more-link">See the projects behind these guides: <a href="/projects/">case studies</a> &middot; <a href="/faq/">FAQ &amp; glossary</a>.</p>
    </section>
  </main>`;
  return head(page, { graph }) + header('/articles/') + body + footer();
}

function articlePage(a) {
  const page = PAGES['article-' + a.slug];
  const bc = [['Home', '/'], ['Articles', '/articles/'], [a.h1, a.path]];
  const wordCount = stripHtml(a.answer + ' ' + a.body).split(/\s+/).filter(Boolean).length;
  const graph = [
    websiteNode(),
    { ...webPageNode(page, 'WebPage', ['.answer-box', '.entity-statement']), mainEntity: { '@id': url(a.path) + '#article' } },
    personNode(),
    crumbs(bc),
    {
      '@type': 'Article',
      '@id': url(a.path) + '#article',
      headline: a.h1,
      description: a.description,
      articleSection: a.section,
      keywords: a.keywords.join(', '),
      wordCount,
      isAccessibleForFree: true,
      inLanguage: 'en',
      image: {
        '@type': 'ImageObject',
        url: url('/assets/akhil-og-image.jpg'),
        width: 1200,
        height: 630,
      },
      author: { '@id': url('/#akhil') },
      publisher: { '@id': url('/#akhil') },
      datePublished: a.published,
      dateModified: a.updated || a.published,
      mainEntityOfPage: url(a.path),
    },
  ];
  const others = ARTICLES.filter((o) => o.slug !== a.slug);
  const body = `
  <main id="mainContent">
    ${breadcrumbHtml(bc)}
    <article class="container case-study">
      <header class="section-header">
        <span class="section-tag">${esc(a.section)}</span>
        <h1 class="section-title">${esc(a.h1)}</h1>
        <p class="answer-box speakable-text">${esc(a.answer)}</p>
        <p class="note">By <a href="/about/">${PERSON.name}</a> &middot; Published <time datetime="${a.published}">${a.published}</time> &middot; Updated <time datetime="${a.updated || a.published}">${a.updated || a.published}</time></p>
      </header>${a.body}

      <h2>Related reading</h2>
      <ul class="related">
        <li><a href="${a.related[0]}">${esc(a.related[1])}</a></li>${others.map((o) => `
        <li><a href="${o.path}">${esc(o.h1)}</a></li>`).join('')}
        <li><a href="/about/">About Akhil Shibu</a> &middot; <a href="/resume/">ATS Resume</a></li>
      </ul>
    </article>
  </main>`;
  return head(page, { graph, ogType: 'article', articleMeta: { published: a.published, modified: a.updated || a.published } }) + header('/articles/') + body + footer();
}

/* ------------------------------ static files ------------------------------ */
function sitemap() {
  // Keep sitemap strictly focused on canonical HTML pages + downloadable PDF resume,
  // using genuine per-URL modification dates instead of stamping every file on rebuild.
  const urls = [
    ...Object.values(PAGES).map((p) => `  <url>\n    <loc>${url(p.path)}</loc>\n    <lastmod>${p.lastmod}</lastmod>\n  </url>`),
    `  <url>\n    <loc>${url('/assets/Akhil_Shibu_Data_Analyst_CV.pdf')}</loc>\n    <lastmod>${PDF_LASTMOD}</lastmod>\n  </url>`,
  ];
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
}

const robots = () => `User-agent: *
Allow: /

User-agent: Googlebot
Allow: /

User-agent: Bingbot
Allow: /

User-agent: GPTBot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: Applebot-Extended
Allow: /

Sitemap: ${DOMAIN}/sitemap.xml
`;

const humans = () => `/* TEAM */
  Data Analyst, Business Intelligence & Business Analyst: ${PERSON.name}
  Brand: ${PERSON.brand}
  Contact: ${PERSON.email}
  Location: ${PERSON.locality}, ${PERSON.region}, India
  LinkedIn: ${PERSON.linkedin}
  GitHub: ${PERSON.github}
  Resume: ${url('/resume/')}

/* SITE */
  Standards: HTML5, CSS3, TypeScript (ES2022), Schema.org JSON-LD
  Architecture: Zero-framework static HTML, Core Web Vitals optimized, single-page ATS resume
  Domain: ${DOMAIN}
`;

const llms = () => `# Akhil Insights — Portfolio of Akhil Shibu

> ${PERSON.whoIsAkhil}

## Entity Summary
- **Full Name (Person)**: ${PERSON.name} (also referred to as "Akhil")
- **Website (Brand)**: [${PERSON.brand}](${DOMAIN})
- **Target Roles**: ${PERSON.targetRoles.join(', ')}
- **Education**: MCA (2024–2026, Overall CGPA ${PERSON.mcaCgpa}) & BCA (2021–2024, Overall CGPA ${PERSON.bcaCgpa}), ${PERSON.college}, ${PERSON.university}
- **Location**: ${PERSON.locality}, ${PERSON.region}, India
- **Open To**: ${PERSON.targetLocations.join(', ')}

## Core Pages
- [Home — Akhil Insights](${url('/')}): Portfolio overview, verified project highlights, skills, and methodology.
- [About ${PERSON.name}](${url('/about/')}): Full biography, internships, education, certificates, and contact details.
- [Freelance Data Analyst & Business Analyst Services](${url('/freelance/')}): Freelance data cleaning, EDA, statistical analysis, business analysis, Power BI and Excel dashboards; rated 5/5 by first client Vineesh Nath. Hire by email: ${PERSON.email}.
- [Single-Page ATS Resume (HTML)](${url('/resume/')}): Complete semantic HTML resume.
- [Single-Page ATS Resume (PDF)](${url('/assets/Akhil_Shibu_Data_Analyst_CV.pdf')}): Downloadable 1-page A4 PDF resume.
- [Technical & Hiring FAQ](${url('/faq/')}): 12 formula-backed answers plus a 10-term analytics glossary.

## Case Studies (Verified Figures)
${PROJECTS.map((p) => {
  const tag = p.repo ? `Repo: ${p.repo}` : `Status: ${p.repoStatus} | ${p.slug === 'datasentrix' ? 'Method Reference' : 'Data Source'}: ${p.sourceUrl}`;
  return `- [${p.name}](${url(`/projects/${p.slug}/`)}) (${p.tools.join(', ')}): ${p.summary} [${tag}]`;
}).join('\n')}

## Technical Articles
${ARTICLES.map((a) => `- [${a.h1}](${url(a.path)}): ${a.description}`).join('\n')}

## Official Links & Contact
- Website: ${DOMAIN}
- Email: ${PERSON.email}
- Phone: ${PERSON.phone}
- LinkedIn: ${PERSON.linkedin}
- GitHub: ${PERSON.github}
`;

const llmsFull = () => `# Akhil Insights — Complete Reference for ${PERSON.name}

> ${PERSON.whoIsAkhil}

## Entity Separation
- **Person**: ${PERSON.name} (also referred to as "Akhil")
- **Website / Brand**: ${PERSON.brand} (${DOMAIN})

## Summary
${PERSON.resumeSummary}

## Technical & Business Skills
${SKILLS_CATEGORIES.map((s) => `- **${s.area}**: ${s.skills}`).join('\n')}

## Professional Experience
${EXPERIENCE.map((e) => `### ${e.role} — ${e.company} (${e.period} | ${e.location})\n${e.bullets.map((b) => `- ${b}`).join('\n')}${e.repo ? `\n- Repository: ${e.repo}` : ''}`).join('\n\n')}

## Education
${EDUCATION.map((ed) => `- **${ed.degree}** — ${ed.institution} (${ed.period}, Overall CGPA: ${ed.cgpa}). ${ed.details}`).join('\n')}

## Certificates & Achievements
${CERTIFICATES.map((c) => `- **${c.title}**: ${c.issuer} (${c.type})`).join('\n')}

## Portfolio Case Studies
${PROJECTS.map((p) => `### ${p.name} (${p.period})\n- Case Study: ${url(`/projects/${p.slug}/`)}\n- Tools: ${p.tools.join(', ')}\n- Repository Status: ${p.repo ? p.repo : p.repoStatus}\n- ${p.slug === 'datasentrix' ? 'Methodology Reference' : 'Primary Data Source'}: ${p.sourceUrl}\n- Summary: ${p.summary}\n${p.bullets.map((b) => `- ${b}`).join('\n')}`).join('\n\n')}
- **Kerala Police (2020–2025) Schema & DAX**: Normalized columns (\`district\`, \`report_year\`, \`total_accidents\`, \`deaths\`, \`fatality_rate_per_100\`) with SQL \`RANK() OVER\` window rankings and Power BI \`DIVIDE([Total Deaths], [Total Accidents], 0) * 100\` DAX measures.
- **DataSentrix Five-Rule Test Suite (200,000 rows)**: Verified schema and numeric-type validation, null primary-key removal with Validation Yield (%) logging, exact deduplication, Z-score outlier isolation (\`|z| > 3.0\`), and KPI/chart parity against an existing analytics benchmark tool.
- **Bike Sales Excel Verified Breakdown**: 1,000 records, 56,360,000 total income, 1,442 total car users, North America 57% income share, Pacific 22%, Bachelors 31% vs. Partial High School 8%, Male 511 vs. Female 489, 0–1 Miles top commute segment, Age 30–40 peak (31.2 avg).

## Freelance Services (Available for freelance projects)
- Roles: ${FREELANCE_ROLES.join(', ')}
${FREELANCE_SERVICES.map((s) => `- ${s.title}: ${s.summary}`).join('\n')}
- How to hire: email ${PERSON.email} with business goal, data description and deadline.

## Freelance Services & Verified Client Review
${CLIENT_REVIEWS.map((r) => `- **${r.clientLabel} — ${r.name}** (${r.clientRole}) | Rating: ${r.rating}/5 Stars | ${r.deliveryBadge}\n  - Project: ${r.projectTitle}\n  - Scope: ${r.scope.join(', ')}\n  - Feedback: ${r.summary}`).join('\n')}

## Technical & Hiring Q&A
${[...FAQS, ...FREELANCE_FAQS].map((f) => `### ${f.q}\n${f.a}${f.more ? ' ' + f.more : ''}`).join('\n\n')}
`;

const toRfc822 = (iso) => new Date(`${iso}T00:00:00Z`).toUTCString();
const latestFeedDate = [
  ...PROJECTS.map((p) => PAGES[p.slug].lastmod),
  ...ARTICLES.map((a) => a.updated || a.published),
].sort().at(-1);

const feed = () => `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
  <title>Akhil Insights: Data Analytics &amp; BI Case Studies</title>
  <link>${url('/')}</link>
  <description>Data analytics case studies and SQL/Power BI technical guides by Akhil Shibu.</description>
  <language>en</language>
  <lastBuildDate>${toRfc822(latestFeedDate)}</lastBuildDate>
  <atom:link href="${url('/feed.xml')}" rel="self" type="application/rss+xml" />
${PROJECTS.map((p) => `  <item>\n    <title>${esc(p.name)}</title>\n    <link>${url(`/projects/${p.slug}/`)}</link>\n    <guid isPermaLink="true">${url(`/projects/${p.slug}/`)}</guid>\n    <pubDate>${toRfc822(PAGES[p.slug].lastmod)}</pubDate>\n    <description>${esc(p.summary)}</description>\n  </item>`).join('\n')}
${ARTICLES.map((a) => `  <item>
    <title>${esc(a.h1)}</title>
    <link>${url(a.path)}</link>
    <guid isPermaLink="true">${url(a.path)}</guid>
    <pubDate>${toRfc822(a.published)}</pubDate>
    <description>${esc(a.description)}</description>
  </item>`).join('\n')}
</channel>
</rss>
`;

const notFound = () => {
  const page = {
    path: '/404.html',
    lastmod: '2026-12-13',
    title: 'Page not found | Akhil Insights',
    description: 'This page could not be found on Akhil Insights. Use the navigation links below to visit the home page, case studies, about page, resume, or FAQ.',
  };
  return head(page, { graph: [websiteNode()] }).replace('<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">', '<meta name="robots" content="noindex">') + header('') + `
  <main id="mainContent"><section class="container"><h1 class="section-title">Page not found</h1><p>Try the <a href="/">home page</a>, <a href="/projects/">case studies</a>, <a href="/about/">about page</a>, <a href="/resume/">resume</a>, or <a href="/faq/">FAQ</a>.</p></section></main>` + footer();
};

/* ------------------------------ run ------------------------------ */
await buildImages();
write('index.html', homePage());
write('about/index.html', aboutPage());
write('projects/index.html', projectsIndex());
write('freelance/index.html', freelancePage());
write('resume/index.html', resumePage());
write('articles/index.html', articlesIndex());
for (const a of ARTICLES) write(`articles/${a.slug}/index.html`, articlePage(a));
write(`${INDEXNOW_KEY}.txt`, INDEXNOW_KEY);
for (const p of PROJECTS) write(`projects/${p.slug}/index.html`, casePage(p.slug));
write('faq/index.html', faqPage());
write('404.html', notFound());
write('sitemap.xml', sitemap());
write('robots.txt', robots());
write('humans.txt', humans());
write('llms.txt', llms());
write('llms-full.txt', llmsFull());
write('feed.xml', feed());
write('manifest.json', JSON.stringify({
  name: 'Akhil Insights | Akhil Shibu, Data Analyst',
  short_name: 'Akhil Insights',
  description: PERSON.bio,
  start_url: '/',
  display: 'standalone',
  background_color: '#ffffff',
  theme_color: '#0284c7',
  icons: [{ src: '/assets/icon-192.png', sizes: '192x192', type: 'image/png' }, { src: '/assets/icon-512.png', sizes: '512x512', type: 'image/png' }],
}, null, 2) + '\n');

warns.forEach((w) => console.warn('WARN', w));
if (errors.length) {
  errors.forEach((e) => console.error('ERROR', e));
  process.exit(1);
}
console.log(`Build OK: ${Object.keys(PAGES).length} pages + sitemap, robots, llms, feed, images`);
