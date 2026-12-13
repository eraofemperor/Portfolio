// Shared site data: single source of truth for name, bio, links, projects, and FAQs.
// Keep NAME / ROLE / BIO consistent across akhilinsights.com, LinkedIn, and GitHub.

import { ARTICLES } from './articles.mjs';
export { ARTICLES };

export const DOMAIN = 'https://www.akhilinsights.com';
// Bing Webmaster Tools: paste the msvalidate.01 content value here to emit the verification meta tag.
export const BING_VERIFICATION = '';
// Google Search Console (HTML tag method): paste the content value to emit <meta name="google-site-verification">.
export const GOOGLE_VERIFICATION = '';
// Yandex Webmaster: paste the content value to emit <meta name="yandex-verification">.
export const YANDEX_VERIFICATION = '';
// IndexNow key (public by design): served at /<key>.txt so Bing/Yahoo/Yandex can verify ownership.
export const INDEXNOW_KEY = '7c1f4a9e2b5d48a0b3e6f91d5c2a8e47';
// Verified publication date of the downloadable PDF resume (updated only when resume content changes).
export const PDF_LASTMOD = '2026-12-14';

export const PERSON = {
  name: 'Akhil Shibu',
  givenName: 'Akhil',
  familyName: 'Shibu',
  brand: 'Akhil Insights',
  alternateNames: ['Akhil'],
  role: 'Fresher Data Analyst, Business Intelligence & Business Analyst',
  bio: 'Fresher Data Analyst, Business Intelligence Analyst, and Business Analyst (MCA 2026, CGPA 8.48, University of Kerala) skilled in SQL, Power BI, Python, and Microsoft Excel.',
  // Concise entity statement shown in the site footer and llms.txt.
  intro: 'Akhil Shibu is a fresher Data Analyst and Business Analyst (MCA 2026, CGPA 8.48) from Thiruvananthapuram, Kerala, India, specializing in SQL, Power BI, Excel, and Python.',
  whoIsAkhil:
    'Akhil Shibu is a fresher Data Analyst, Business Intelligence Analyst, and Business Analyst from Thiruvananthapuram, Kerala, India. An MCA graduate from the University of Kerala (2026, CGPA 8.48), he specializes in SQL, Power BI, Microsoft Excel, Python, automated ETL data cleaning, and KPI dashboarding.',
  email: 'akhilshibu03@gmail.com',
  phone: '+91 9061511805',
  phoneHref: '+919061511805',
  github: 'https://github.com/eraofemperor',
  linkedin: 'https://www.linkedin.com/in/-akhilshibu',
  address: 'Akhilandom, Puthukkari, Chirayinkeezhu',
  locality: 'Thiruvananthapuram',
  region: 'Kerala',
  country: 'IN',
  college: 'CHMM College for Advanced Studies',
  university: 'University of Kerala',
  mcaCgpa: '8.48',
  bcaCgpa: '7.4',
  resumeSubtitle: 'Data Analyst | Business Intelligence | Business Analyst',
  resumeSummary:
    'Akhil Shibu is an MCA graduate from Kerala University (2026, CGPA: 8.48) with hands-on experience in data analysis, data cleaning, ETL pipelines, SQL, Python, Power BI, and Microsoft Excel. Skilled in extracting and processing data from PDF reports, performing exploratory data analysis (EDA), building interactive KPI dashboards, and validating data quality. Developed DataSentrix, a data analytics platform tested on a 200,000-row dataset. Also experienced in API testing and functional testing through internships. Seeking opportunities as a Data Analyst, Business Intelligence Analyst, Business Analyst, Power BI Developer, or SQL Analyst.',
  targetRoles: [
    'Data Analyst',
    'Junior Data Analyst',
    'Data Analyst Trainee',
    'Business Intelligence (BI) Analyst',
    'Business Analyst',
    'Associate Business Analyst',
    'Power BI Developer',
    'SQL Data Analyst',
    'MIS & Reporting Analyst',
    'Data Quality Analyst',
    'Freelance Data Analyst',
    'Freelance Business Analyst',
    'Freelance Power BI Developer',
  ],
  targetLocations: [
    'Thiruvananthapuram (Technopark)',
    'Kochi / Ernakulam (Infopark)',
    'Kozhikode (Cyberpark)',
    'Bengaluru (Bangalore)',
    'Chennai',
    'Hyderabad',
    'Pune',
    'Mumbai',
    'Delhi NCR',
    'Remote Worldwide',
  ],
  extraSameAs: [],
};

export const EXPERIENCE = [
  {
    role: 'Quality Assurance Intern',
    company: 'Kerala Sellers',
    period: '11/2025 – 12/2025',
    location: 'Thiruvananthapuram, Kerala',
    bullets: [
      'Performed manual and functional testing across buyer and seller modules of a hyperlocal e-commerce platform.',
      'Tested APIs using Postman and documented defects and test results using Excel, Word, and Google Sheets.',
    ],
  },
  {
    role: 'Python / Django Intern',
    company: 'Digital Product Solutions',
    period: '04/2025 – 05/2025',
    location: 'Thiruvananthapuram, Kerala',
    repo: 'https://github.com/eraofemperor/evalora-sub',
    repoLabel: 'Evalora repository on GitHub',
    bullets: [
      'Developed project Evalora, a project that converts handwritten text into digital text using a model accessed through an API.',
    ],
  },
];

export const EDUCATION = [
  {
    degree: 'Master of Computer Applications (MCA)',
    shortDegree: 'MCA',
    institution: 'CHMM College for Advanced Studies, University of Kerala',
    period: '08/2024 – 10/2026',
    cgpa: '8.48',
    details: 'Coursework includes relational databases, SQL query optimisation, Python, algorithms and data structures, and web architecture.',
  },
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    shortDegree: 'BCA',
    institution: 'CHMM College for Advanced Studies, University of Kerala',
    period: '11/2021 – 04/2024',
    cgpa: '7.4',
    details: 'Core foundations in computer science, database management systems, programming, and software engineering.',
  },
];

export const CERTIFICATES = [
  {
    title: 'Google AI Essentials',
    issuer: 'Coursera / Google',
    type: 'Course certificate',
  },
  {
    title: 'Prompt Engineering',
    issuer: 'Infosys Springboard',
    type: 'Course certificate',
  },
  {
    title: 'Participant, 24-Hour Hackathon',
    issuer: 'TKM College of Engineering',
    type: 'Hackathon',
  },
];

export const SKILLS_CATEGORIES = [
  {
    area: 'Analytics & Business Intelligence',
    skills: 'Power BI (Data Modeling, Star Schema, DAX Measures, KPI Dashboards, Drill-downs), Microsoft Excel (Pivot Tables, Power Query, VLOOKUP, XLOOKUP, Slicers, Dashboards), Data Visualization, KPI & Variance Analysis, Data Cleaning, Exploratory Data Analysis (EDA), Statistical Analysis, Data Storytelling, MIS & Business Reporting.',
  },
  {
    area: 'Programming & Databases',
    skills: 'Python (Pandas, NumPy, Matplotlib, Django), SQL (Joins, Aggregations, Subqueries, CTEs, Window Functions), ETL Pipelines, Schema Validation, PostgreSQL, MySQL, SQLite.',
  },
  {
    area: 'Business Analysis & Quality Assurance',
    skills: 'Requirements Gathering, Stakeholder Reporting, Root Cause Analysis, Manual & Functional Testing, REST API Testing, Defect Documentation, UAT, Data Quality Assurance.',
  },
  {
    area: 'Tools & Workflow',
    skills: 'Postman, Google Sheets, Git & GitHub, ECharts, Notion, MS PowerPoint, MS Word.',
  },
];

export const FREELANCE_SERVICES = [
  {
    title: 'Freelance Data Cleaning & Preparation',
    summary: 'Transform messy CSVs, Excel workbooks, and PDF reports into structured, analysis-ready datasets using repeatable Python (Pandas) and Power Query validation rules.',
    deliverables: ['Duplicate & null-key removal', 'Schema standardization', 'Z-score outlier detection', 'Source-total reconciliation'],
  },
  {
    title: 'Freelance EDA & Statistical Analysis',
    summary: 'Profile distributions, uncover segment drivers, separate rate vs. volume anomalies, and quantify business variance with clear statistical rigor.',
    deliverables: ['Distribution & trend profiling', 'Segment & cohort analysis', 'Statistical & variance checks', 'Decision-ready insights brief'],
  },
  {
    title: 'Freelance Power BI Dashboard Development',
    summary: 'Model clean star schemas with explicit DAX measures, executive KPI scorecards, geographic maps, slicers, and drill-downs reconciled against source totals.',
    deliverables: ['Star-schema modeling', 'Explicit DAX KPI measures', 'Slicers & drill-down views', 'Verified .pbix dashboard delivery'],
  },
  {
    title: 'Freelance Business Analysis & Excel Dashboards',
    summary: 'Translate stakeholder questions into clear KPI frameworks, automated Power Query pipelines, Pivot Tables, XLOOKUP models, and macro-free Excel dashboards.',
    deliverables: ['Business KPI scoping', 'Power Query automation', 'Pivot Charts & linked slicers', 'Actionable recommendations'],
  },
];

export const FREELANCE_ROLES = [
  'Freelance Data Analyst',
  'Freelance Business Analyst',
  'Freelance Power BI Developer',
  'Freelance Excel Dashboard Expert',
  'Freelance Data Cleaning & EDA',
];

// Answer-first freelance FAQs (35-65 word answers). Shown only on /freelance/ so FAQPage schema is never duplicated.
export const FREELANCE_FAQS = [
  {
    q: 'What does a freelance data analyst do?',
    a: 'A freelance data analyst cleans raw data, explores it to find patterns, applies statistical analysis, and presents results as dashboards or reports for a client\u2019s business question, working project by project instead of as a full-time employee. Akhil Shibu offers this end to end, from data cleaning and EDA to Power BI dashboards.',
    more: '',
  },
  {
    q: 'What can a freelance business analyst deliver in a data project?',
    a: 'A freelance business analyst turns a business question into measurable KPIs, checks data quality, analyzes drivers and variances, and delivers clear recommendations in a dashboard or brief. Akhil Shibu\u2019s first freelance client received an end-to-end business analysis covering data cleaning, EDA, statistical analysis and a Power BI dashboard, delivered on time.',
    more: '',
  },
  {
    q: 'How do I hire Akhil Shibu as a freelance data analyst?',
    a: 'To hire Akhil Shibu as a freelance data analyst or business analyst, email akhilshibu03@gmail.com with your business goal, a short description of your data, and your deadline. Use the Request a Quote button on this page. He will review the scope and reply with next steps for your project.',
    more: '',
  },
  {
    q: 'What does a freelance Power BI developer deliver?',
    a: 'A freelance Power BI developer builds an interactive dashboard from your data: cleaning it, modeling it as a star schema, writing explicit DAX measures, and adding KPI cards, slicers and drill-downs. Every figure is reconciled against the source data before handover, so stakeholders can trust the numbers they see.',
    more: '',
  },
  {
    q: 'What should I share before a freelance data cleaning or EDA project?',
    a: 'Share the raw files (CSV, Excel or PDF reports), the business question you want answered, a short description of each column, and your deadline. This lets a freelance data analyst scope the data cleaning and exploratory data analysis (EDA) accurately and confirm the dashboard or report format you need before work begins.',
    more: '',
  },
  {
    q: 'Can Akhil Shibu take freelance projects remotely?',
    a: 'Yes. Akhil Shibu is based in Thiruvananthapuram, Kerala, and works with clients remotely, so freelance data analysis, business analysis and Power BI projects can be handled online for businesses across India and other countries. Project details are shared by email, and deliverables such as Power BI or Excel dashboards are handed over digitally.',
    more: '',
  },
];

export const CLIENT_REVIEWS = [
  {
    clientLabel: '1st Client',
    name: 'Vineesh Nath',
    clientRole: 'Freelance Client · End-to-End Business Analysis & Power BI Project',
    rating: 5,
    projectTitle: 'End-to-End Business Analysis & Power BI Dashboard',
    deliveryBadge: 'Delivered on time',
    scope: ['Data Cleaning', 'Exploratory Data Analysis (EDA)', 'Statistical Analysis', 'Business Analysis', 'Power BI Dashboard'],
    summary:
      'Satisfied with Akhil Shibu’s end-to-end business analysis delivery—from raw data cleaning, exploratory data analysis (EDA), and statistical analysis through to an interactive Power BI dashboard, all completed accurately and delivered on time.',
  },
];

export const PROJECTS = [
  {
    slug: 'kerala-road-accident-analysis',
    name: 'Road Accident Analytics (2020–2025)',
    short: 'Kerala Road Accident Analytics (2020–2025)',
    category: 'Public Safety & Geospatial Analytics',
    period: '09/2026 – 10/2026',
    tools: ['Python', 'SQL', 'Power BI', 'Microsoft Excel', 'Pandas'],
    keywords: ['Kerala road accident analysis', 'Kerala Police road accident statistics', 'SQL window functions', 'Power BI dashboard', 'fatality rate per 100 accidents'],
    metrics: [['+79% vs +25%', 'accidents vs. deaths (2020–2025)'], ['12.3 / 100', 'Palakkad fatality rate (rank #1)']],
    bullets: [
      'Cleaned 6 years of Kerala Police district-wise accident data from PDFs into a 114-row dataset, resolving inconsistent district reporting and reconciling totals against source.',
      'Found accidents rose 79% (2020 to 2025) while deaths rose only 25%; top 5 districts account for 39% of accidents, and Palakkad has the highest fatality rate (12.3 per 100) despite ranking 6th in volume.',
      'Built an interactive Power BI dashboard (KPI cards, YoY trends, district map, drill-downs) to guide enforcement and awareness spending.',
    ],
    repo: null,
    repoLabel: null,
    repoStatus: 'Private / Pre-Release',
    sourceUrl: 'https://keralapolice.gov.in/road-accidents',
    sourceLabel: 'Kerala Police Road Accident Statistics',
    summary:
      'Six-year (2020–2025) district-wise analysis of official Kerala Police road accident PDFs reconciled into a 114-row SQL and Power BI model comparing volume against fatality rate.',
  },
  {
    slug: 'datasentrix',
    name: 'DataSentrix: Data Analytics Platform',
    short: 'DataSentrix',
    category: 'Data Quality & ETL Platform - Python / Django / SQL',
    period: '01/2026 – Present',
    tools: ['Python', 'Django', 'PostgreSQL', 'Pandas', 'ECharts', 'Matplotlib', 'API', 'SQLite'],
    keywords: ['data cleaning in Python', 'ETL pipeline', 'automated data validation', 'Z-score outlier detection', 'Django analytics platform'],
    metrics: [['200,000 rows', 'tested with automated quality rules'], ['Benchmark verified', 'functional testing vs. existing tool']],
    bullets: [
      'Built a web-based analytics platform with dataset uploads, data cleaning, KPI metrics, charts, and AI-assisted insights.',
      'Tested on a 200,000-row dataset with defined data quality rules (duplicates, missing values, outliers); verified accuracy via functional testing against an existing tool.',
    ],
    repo: null,
    repoLabel: null,
    repoStatus: 'Soon to be live',
    sourceUrl: 'https://pandas.pydata.org/docs/user_guide/missing_data.html',
    sourceLabel: 'Pandas Data Cleaning Reference',
    summary:
      'Web-based Python and Django data analytics platform tested on a 200,000-row dataset with automated cleaning rules (duplicates, missing values, outliers), KPI metrics, ECharts/Matplotlib visuals, and AI-assisted insights.',
  },
  {
    slug: 'bike-sales-dashboard',
    name: 'Bike Sales Analysis',
    short: 'Bike Sales Excel Dashboard',
    category: 'Commercial Intelligence - Microsoft Excel',
    period: '08/2026 – 09/2026',
    tools: ['Microsoft Excel', 'Pivot Tables', 'Power Query', 'XLOOKUP', 'Slicers', 'KPI Cards'],
    keywords: ['Excel sales dashboard', 'Microsoft Excel portfolio project', 'Power Query', 'XLOOKUP', 'Pivot Tables'],
    metrics: [['57% income', 'North America share (Pacific 22%)'], ['31% buyers', 'Bachelors segment (1,000 records)']],
    bullets: [
      'Cleaned a Kaggle dataset and built Pivot Tables, charts, and an interactive Excel dashboard to analyse sales patterns.',
      'Found North America drives 57% of income and Pacific 22%; analysed how commute distance and education affect bike purchases.',
    ],
    repo: 'https://github.com/eraofemperor/Bike-Sales-Excel-Dashboard',
    repoLabel: 'GitHub Repository',
    repoStatus: 'Public on GitHub',
    deliverableUrl: 'https://github.com/eraofemperor/Bike-Sales-Excel-Dashboard/blob/main/Excel%20Project%20Dataset.xlsx',
    deliverableLabel: 'Download Excel Workbook (.xlsx)',
    sourceUrl: 'https://www.kaggle.com/datasets?search=bike+buyers',
    sourceLabel: 'Kaggle Bike Buyers Dataset',
    summary:
      'Interactive Microsoft Excel dashboard analyzing 1,000 Kaggle customer records (56.36M total income), showing how region, commute distance, education, and age drive bike purchases.',
  },
];

// People-first, answer-first FAQs (40-60 word direct answers; zero self-promotional location stuffing).
// Authoritative FAQPage JSON-LD is emitted once on /faq/; Home displays a compact 4-question teaser without duplicate schema.
const F = {
  fatalityRate: {
    q: 'How was the Kerala road accident fatality rate (12.3 per 100) calculated?',
    a: 'The fatality rate is calculated as (Total Deaths / Total Accidents) * 100 for each district across six years (2020–2025) of official Kerala Police reports. Palakkad recorded 12.3 deaths per 100 accidents—the highest fatality rate in Kerala despite ranking sixth in total volume—proving why severity metrics must pair with volume.',
    more: 'Every annual district total was reconciled against the published Kerala Police PDF tables before running Power BI DAX measures.',
    link: ['/projects/kerala-road-accident-analysis/', 'Kerala Road Accident Analytics (2020–2025) case study'],
  },
  pdfCleaning: {
    q: 'How do you clean multi-year government PDF reports into a structured SQL dataset?',
    a: 'Extract tables from each annual PDF with Python and Pandas, standardize inconsistent city and rural police district labels across years, strip header or footer artifacts, and reshape into a normalized table. In the Kerala Police 2020–2025 project, six annual PDFs became 114 district-year rows reconciled line-by-line against official source totals.',
    more: 'Documenting every mapping rule in Python makes the cleaning repeatable whenever a new year is published.',
    link: ['/projects/kerala-road-accident-analysis/', 'PDF-to-SQL reconciliation workflow'],
  },
  sqlWindow: {
    q: 'How do SQL window functions like RANK() OVER compare crash volume against fatality rate?',
    a: 'Unlike a plain GROUP BY, SQL window functions such as RANK() OVER (ORDER BY total_accidents DESC) and RANK() OVER (ORDER BY fatality_rate DESC) compute side-by-side rankings without collapsing district rows. That immediately highlights anomalies like Palakkad ranking sixth in crash volume yet first in fatality rate (12.3 per 100).',
    more: 'Using a CTE to calculate totals first keeps the ranking query readable and easy to audit.',
    link: ['/articles/kerala-road-accident-analysis-sql-window-functions/', 'SQL window functions step-by-step guide'],
  },
  pbiPortfolio: {
    q: 'What should a Power BI portfolio project demonstrate to hiring managers?',
    a: 'A strong Power BI portfolio project starts with one clear decision, shows repeatable Power Query cleaning, models facts and dimensions in a star schema, uses context-aware DAX measures, offers purposeful slicers and drill-downs, and reconciles every dashboard KPI card against the raw source table so managers can trust the numbers.',
    more: 'A single focused executive page beats a crowded workbook full of disconnected visuals.',
    link: ['/articles/build-power-bi-dashboard-from-scratch/', 'How to build a Power BI dashboard from scratch'],
  },
  fresherSkills: {
    q: 'How can a fresher data analyst demonstrate SQL, Python, and Excel readiness?',
    a: 'Pair each core tool with a verifiable, end-to-end project rather than listing skill badges. Prove Excel with interactive Pivot Tables, Power Query, and XLOOKUP dashboards; SQL with CTEs and window-function rankings; Power BI with DAX star schemas; and Python with repeatable Pandas data-cleaning rules tested on large multi-thousand-row datasets.',
    more: 'Publishing source links, clear formulas, and concrete findings gives recruiters objective proof.',
    link: ['/articles/data-analyst-fresher-skills-checklist/', 'Data analyst fresher skills checklist'],
  },
  zscore: {
    q: 'How does Z-score outlier detection work in automated data cleaning?',
    a: 'A Z-score measures how many standard deviations a numeric value sits from the column mean using z = (x - μ) / σ. In DataSentrix, records exceeding the |z| > 3.0 threshold are isolated and flagged for review rather than silently deleted, protecting KPI averages while tracking pipeline Validation Yield (%).',
    more: 'See the full five-rule verification matrix on the DataSentrix case study.',
    link: ['/projects/datasentrix/', 'DataSentrix automated data quality platform'],
  },
  datasentrixTesting: {
    q: 'What is DataSentrix and how was its 200,000-row data quality testing performed?',
    a: 'DataSentrix is a Python, Django, PostgreSQL, and Pandas analytics platform built by Akhil Shibu. Tested on a 200,000-row dataset across schema validation, null-key checks, deduplication, Z-score outlier isolation, and KPI parity rules, every aggregate metric and chart series was functionally verified against an existing benchmark tool.',
    more: 'It generates cleaned outputs, KPI metrics, ECharts and Matplotlib visuals, and AI-assisted insights.',
    link: ['/projects/datasentrix/', 'DataSentrix case study'],
  },
  pbiVsExcel: {
    q: 'When should a team use a Microsoft Excel dashboard versus Power BI?',
    a: 'Use Microsoft Excel with Power Query, Pivot Tables, XLOOKUP, and slicers for smaller datasets (under ~100,000 rows) and portable workbook sharing across business teams. Choose Power BI when combining multi-table star schemas, complex DAX measures, scheduled refreshes, and interactive map or drill-down reporting across larger organizational audiences.',
    more: 'Compare the Bike Sales Excel workbook with the Kerala Road Accident Power BI dashboard.',
    link: ['/projects/bike-sales-dashboard/', 'Bike Sales Excel Dashboard case study'],
  },
  bikeSalesFindings: {
    q: 'What did the Bike Sales Excel analysis reveal about income, education, and commute distance?',
    a: 'Analyzing 1,000 Kaggle customer records (56.36 million total income) in Excel showed North America contributes 57% of total income while Pacific contributes 22%. Buyers with Bachelors degrees made up 31% of purchases versus 8% for Partial High School, and shorter commutes (0–1 miles) generated the highest bike purchase volume.',
    more: 'Both the Excel workbook (.xlsx) and dashboard screenshot are publicly available on GitHub.',
    link: ['/projects/bike-sales-dashboard/', 'Bike Sales Excel Dashboard case study'],
  },
  rolesLocations: {
    q: 'What roles, locations, and work modes is Akhil Shibu available for?',
    a: 'Akhil Shibu is open to full-time, trainee, and freelance roles as a Data Analyst, Business Intelligence Analyst, Business Analyst, Power BI Developer, SQL Analyst, or MIS Reporting Analyst. Based in Thiruvananthapuram, Kerala, he is available for Technopark, Infopark Kochi, Bengaluru, Chennai, Hyderabad, other Indian tech hubs, and remote teams.',
    more: 'Reach out by email or LinkedIn with role details or project scope.',
    link: ['/about/#contact', 'contact Akhil Shibu'],
  },
  background: {
    q: 'What is Akhil Shibu’s education, internship experience, and certification background?',
    a: 'Akhil Shibu completed his MCA (2024–2026, Overall CGPA 8.48) and BCA (2021–2024, Overall CGPA 7.4) at CHMM College for Advanced Studies, University of Kerala. He completed internships as a Quality Assurance Intern at Kerala Sellers (manual, functional, and Postman API testing) and Python/Django Intern at Digital Product Solutions (project Evalora).',
    more: 'He also holds Google AI Essentials (Coursera) and Prompt Engineering (Infosys Springboard) certificates.',
    link: ['/about/#credentials', 'education, experience, and certificates'],
  },
  resumeContact: {
    q: 'How can recruiters view Akhil Shibu’s ATS resume or get in touch?',
    a: 'Recruiters can view Akhil Shibu’s single-page ATS resume at akhilinsights.com/resume/ or download the print-ready A4 PDF directly. For interviews, full-time openings, or BI projects, email akhilshibu03@gmail.com or connect via his verified LinkedIn profile (https://www.linkedin.com/in/-akhilshibu) and GitHub (https://github.com/eraofemperor). Phone contact is on the resume.',
    more: 'The online HTML resume and downloadable A4 PDF are generated from the same source so they stay identical.',
    link: ['/resume/', 'single-page ATS resume'],
  },
};

export const FAQS = [
  F.fatalityRate,
  F.pdfCleaning,
  F.sqlWindow,
  F.pbiPortfolio,
  F.fresherSkills,
  F.zscore,
  F.datasentrixTesting,
  F.pbiVsExcel,
  F.bikeSalesFindings,
  F.rolesLocations,
  F.background,
  F.resumeContact,
];

// Compact 4-question teaser on the home page (no duplicate FAQPage JSON-LD emitted on /).
export const HOME_FAQS = [F.fatalityRate, F.pbiPortfolio, F.datasentrixTesting, F.rolesLocations];

export const PAGES = {
  home: {
    path: '/',
    lastmod: '2026-12-14',
    title: 'Akhil Shibu | Data Analyst & Freelance Power BI Developer',
    description:
      'Akhil Shibu (MCA 2026, CGPA 8.48): data analyst and business analyst in Kerala, open to jobs and freelance projects. SQL, Power BI, Python, Excel.',
  },
  about: {
    path: '/about/',
    lastmod: '2026-12-14',
    title: 'About Akhil Shibu | Data Analyst & MCA Graduate, Kerala',
    description:
      'Biography, education (MCA 8.48, BCA 7.4), QA and Python/Django internships, skills, and certificates of Data Analyst Akhil Shibu in Kerala.',
  },
  projects: {
    path: '/projects/',
    lastmod: '2026-12-13',
    title: 'Data Analytics Case Studies | SQL, Power BI & Python',
    description:
      'End-to-end analytics case studies by Akhil Shibu: Kerala Police road accident analysis (2020–2025), DataSentrix ETL platform, and Bike Sales Excel.',
  },
  'kerala-road-accident-analysis': {
    path: '/projects/kerala-road-accident-analysis/',
    lastmod: '2026-12-14',
    title: 'Kerala Road Accident Analytics (2020–2025) | SQL & BI',
    description:
      'Analysis of 6 years (2020–2025) of Kerala Police district-wise road accident PDFs: +79% crashes, +25% deaths, and Palakkad at 12.3 deaths per 100.',
  },
  datasentrix: {
    path: '/projects/datasentrix/',
    lastmod: '2026-12-14',
    title: 'DataSentrix: Python & Django Data Analytics Platform',
    description:
      'DataSentrix is a Python, Django and PostgreSQL analytics platform tested on 200,000 rows with automated cleaning, Z-score outliers and KPI charts.',
  },
  'bike-sales-dashboard': {
    path: '/projects/bike-sales-dashboard/',
    lastmod: '2026-12-13',
    title: 'Bike Sales Excel Dashboard: Power Query & Pivot Analysis',
    description:
      'Interactive Excel dashboard of 1,000 Kaggle customer records (56.36M income): North America drives 57%, Pacific 22%, and Bachelors buyers 31%.',
  },
  resume: {
    path: '/resume/',
    lastmod: '2026-12-14',
    title: 'Akhil Shibu Resume | Data Analyst (SQL, Power BI, Excel)',
    description:
      'Single-page ATS resume of Akhil Shibu (MCA 2026, CGPA 8.48): SQL, Power BI, Python, Excel, QA & Django internships, and three analytics projects.',
  },
  faq: {
    path: '/faq/',
    lastmod: '2026-12-14',
    title: 'Data Analytics FAQ & Glossary | Akhil Shibu Portfolio',
    description:
      'Answers on SQL window functions, Power BI star schemas, Kerala accident fatality rates, DataSentrix ETL validation, and hiring Akhil Shibu.',
  },
  articles: {
    path: '/articles/',
    lastmod: '2026-12-14',
    title: 'Data Analytics Articles: SQL, Power BI & Python Guides',
    description:
      'Practical technical guides by Akhil Shibu on SQL window functions, building Power BI dashboards from scratch, and fresher data analyst skills.',
  },
  freelance: {
    path: '/freelance/',
    lastmod: '2026-12-14',
    title: 'Freelance Data Analyst & Business Analyst | Akhil Shibu',
    description:
      'Hire freelance data analyst and freelance business analyst Akhil Shibu for data cleaning, EDA, Power BI and Excel dashboards. Rated 5/5 by a client.',
  },
};

for (const a of ARTICLES) PAGES['article-' + a.slug] = { path: a.path, lastmod: a.updated || a.published, title: a.title, description: a.description };
