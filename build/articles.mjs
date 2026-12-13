// Answer-first technical articles grounded strictly in verified portfolio data and official documentation.
// Verified figures used across the site:
// - Kerala Police (2020–2025): 6 years of PDFs -> 114-row dataset, accidents +79%, deaths +25%, top 5 districts = 39%, Palakkad = 12.3 deaths/100 (#1 rate, #6 volume)
// - DataSentrix: 200,000-row dataset tested with duplicates, missing values, Z-score outliers; verified via functional testing vs existing tool
// - Bike Sales (Kaggle): 1,000 customer records, 56,360,000 total income, North America 57%, Pacific 22%, Bachelors 31%, Partial High School 8%, Age 30–40 peak (31.2 avg), 0–1 miles highest commute segment

export const ARTICLES = [
  {
    slug: 'kerala-road-accident-analysis-sql-window-functions',
    title: 'Kerala Road Accident Analysis with SQL Window Functions',
    description:
      'Step-by-step SQL guide: reconciling 6 years (2020–2025) of Kerala Police accident PDFs into 114 rows and ranking volume vs. fatality rate with RANK().',
    h1: 'How I analyzed Kerala road accident data (2020–2025) with SQL window functions',
    section: 'SQL & Public Safety Analytics',
    keywords: ['SQL window functions', 'RANK() OVER', 'Kerala Police road accident statistics', 'fatality rate analysis', 'SQL CTE'],
    published: '2026-11-01',
    updated: '2026-12-13',
    answer:
      'To analyze multi-year road accident reports with SQL window functions, clean and reconcile the district-year table first, compute fatality rate as (Deaths / Accidents) * 100 inside a CTE, then apply parallel RANK() OVER clauses for crash volume and fatality rate. On 2020–2025 Kerala Police data (114 rows), this exposed Palakkad ranking sixth in volume yet first in fatality rate at 12.3 deaths per 100 crashes.',
    related: ['/projects/kerala-road-accident-analysis/', 'Kerala Road Accident Analytics (2020–2025) case study'],
    body: `
      <h2>What question was I trying to answer?</h2>
      <p>Ranking districts purely by total road accidents directs traffic enforcement toward the most populated urban areas, but misses corridors where crashes are far deadlier. Using six years (2020–2025) of official district-wise road accident PDF reports published by the <a href="https://keralapolice.gov.in/road-accidents" target="_blank" rel="noopener noreferrer">Kerala Police Road Accidents portal</a>, I wanted to compare total accident volume against <strong>fatality rate per 100 accidents</strong> across Kerala.</p>

      <h2>Metric definitions</h2>
      <ul class="principles">
        <li><strong>Fatality Rate (per 100 accidents):</strong> <code>(SUM(deaths) / SUM(total_accidents)) * 100</code>. Measures crash lethality independent of total traffic volume.</li>
        <li><strong>Six-Year Growth (%):</strong> <code>((value_2025 - value_2020) / value_2020) * 100</code>. Tracks whether fatalities grew at the same pace as total crashes from 2020 to 2025.</li>
        <li><strong>Top-5 Concentration Share (%):</strong> Share of total state accidents occurring inside the five highest-volume districts.</li>
      </ul>

      <h2>Step 1: Cleaning six years of Kerala Police PDFs into 114 rows</h2>
      <p>Annual police PDFs often split major districts into City and Rural police jurisdictions and vary naming conventions across reporting years. Before running SQL, I extracted all six yearly tables with Python and Pandas, normalized district identifiers into a consistent 114-row district-year dataset, and reconciled every yearly sum against the official source PDF totals so zero records were dropped or double-counted.</p>

      <h2>Step 2: Ranking volume vs. fatality rate with RANK() OVER</h2>
      <p>A plain <code>GROUP BY</code> aggregates totals, whereas <a href="https://www.postgresql.org/docs/current/tutorial-window.html" target="_blank" rel="noopener noreferrer">SQL window functions</a> (<code>RANK() OVER</code>) let you compare multiple rankings side by side on the exact same district row without collapsing detail:</p>
      <pre><code>-- Reconciled 2020–2025 Kerala Police district-year table (114 rows)
WITH district_summary AS (
  SELECT
    district,
    SUM(total_accidents) AS accidents_6yr,
    SUM(deaths)          AS deaths_6yr,
    ROUND(100.0 * SUM(deaths) / NULLIF(SUM(total_accidents), 0), 1) AS fatality_rate_per_100
  FROM kerala_road_accidents
  WHERE report_year BETWEEN 2020 AND 2025
  GROUP BY district
)
SELECT
  district,
  accidents_6yr,
  deaths_6yr,
  fatality_rate_per_100,
  RANK() OVER (ORDER BY accidents_6yr DESC)         AS volume_rank,
  RANK() OVER (ORDER BY fatality_rate_per_100 DESC) AS fatality_rate_rank
FROM district_summary
ORDER BY fatality_rate_rank;</code></pre>

      <h2>Step 3: Measuring the 2020–2025 volume vs. fatality divergence</h2>
      <p>A second window query using <code>LAG() OVER (ORDER BY report_year)</code> and baseline comparison against 2020 tracks year-over-year acceleration across the six-year span:</p>
      <pre><code>WITH yearly AS (
  SELECT
    report_year,
    SUM(total_accidents) AS accidents,
    SUM(deaths)          AS deaths
  FROM kerala_road_accidents
  GROUP BY report_year
)
SELECT
  report_year,
  accidents,
  deaths,
  ROUND(100.0 * (accidents - FIRST_VALUE(accidents) OVER (ORDER BY report_year))
        / FIRST_VALUE(accidents) OVER (ORDER BY report_year), 1) AS accidents_vs_2020_pct,
  ROUND(100.0 * (deaths - FIRST_VALUE(deaths) OVER (ORDER BY report_year))
        / FIRST_VALUE(deaths) OVER (ORDER BY report_year), 1) AS deaths_vs_2020_pct
FROM yearly
ORDER BY report_year;</code></pre>

      <h2>What did the analysis reveal?</h2>
      <div class="table-wrap"><table>
        <thead><tr><th>Metric (2020–2025)</th><th>Verified Finding</th><th>Analytical Takeaway</th></tr></thead>
        <tbody>
          <tr><td>Total accident growth (2020 to 2025)</td><td><strong>+79%</strong></td><td>Sharp volume rebound post-2020 lockdowns</td></tr>
          <tr><td>Total fatality growth (2020 to 2025)</td><td><strong>+25%</strong></td><td>Deaths rose much slower than total crashes</td></tr>
          <tr><td>Top 5 districts share of accidents</td><td><strong>39%</strong></td><td>Volume concentrates heavily in five districts</td></tr>
          <tr><td>Palakkad fatality rate</td><td><strong>12.3 deaths per 100</strong></td><td>#1 highest lethality despite ranking #6 in volume</td></tr>
        </tbody>
      </table></div>
      <p>These district SQL tables fed directly into an interactive Power BI dashboard with KPI cards, year-over-year trend visuals, a district map, and drill-downs. Read the full methodology and source links in the <a href="/projects/kerala-road-accident-analysis/">Kerala Road Accident Analytics (2020–2025) case study</a>.</p>`,
  },
  {
    slug: 'build-power-bi-dashboard-from-scratch',
    title: 'How to Build a Power BI Dashboard from Scratch',
    description:
      'Six-step Power BI guide with real star-schema modeling, DAX fatality-rate formulas, slicer design, and source-total reconciliation from live projects.',
    h1: 'How to build a Power BI dashboard from scratch',
    section: 'Power BI & Business Intelligence',
    keywords: ['Power BI dashboard', 'star schema', 'DAX measures', 'Power Query', 'KPI reconciliation'],
    published: '2026-11-01',
    updated: '2026-12-13',
    answer:
      'To build a Power BI dashboard from scratch, define the business decision and KPIs first, clean source data in Power Query or Python, model tables as a star schema, write explicit DAX measures such as DIVIDE() rates and YoY growth, add focused visuals with slicers, and reconcile every KPI card against source totals before publishing.',
    related: ['/projects/kerala-road-accident-analysis/', 'Kerala Road Accident Analytics Power BI case study'],
    body: `
      <h2>Step 1: Define the management decision before opening Power BI</h2>
      <p>Every strong dashboard starts with one concrete question—for example, in the <a href="/projects/kerala-road-accident-analysis/">Kerala Road Accident Analytics (2020–2025)</a> project: <em>"Should enforcement and road-safety awareness budgets follow total crash volume or fatality rate per 100 crashes?"</em> Listing 3–4 decision-driving KPIs upfront prevents building cluttered pages nobody uses.</p>

      <h2>Step 2: Clean and standardize source files repeatably</h2>
      <p>Inspect data types, null values, duplicates, and inconsistent category labels before loading visuals. In the Kerala Police dataset, six annual PDFs had to be normalized into 114 consistent district-year rows; in <a href="/projects/datasentrix/">DataSentrix</a>, the same cleaning logic runs programmatically on up to 200,000 rows using repeatable Python rules rather than manual cell edits.</p>

      <h2>Step 3: Model facts and dimensions as a star schema</h2>
      <p>Following Microsoft's <a href="https://learn.microsoft.com/en-us/power-bi/guidance/star-schema" target="_blank" rel="noopener noreferrer">Power BI star schema guidance</a>, separate numeric <strong>fact tables</strong> (such as <code>Fact_Accidents</code> containing year, district key, crash count, and deaths) from descriptive <strong>dimension tables</strong> (<code>Dim_District</code>, <code>Dim_Year</code>). Star schemas keep filter propagation predictable, eliminate ambiguous bi-directional joins, and make DAX formulas dramatically simpler.</p>

      <h2>Step 4: Write explicit DAX measures (avoid implicit sums)</h2>
      <p>Per the <a href="https://learn.microsoft.com/en-us/dax/dax-overview" target="_blank" rel="noopener noreferrer">official DAX overview</a>, explicit measures evaluate dynamically under any slicer or drill-down context. Always use <code>DIVIDE()</code> for ratio metrics so zero-denominator edge cases never break a card:</p>
      <pre><code>-- Explicit DAX measures used for district severity comparison
Total Accidents = SUM ( Fact_Accidents[Total_Accidents] )

Total Deaths = SUM ( Fact_Accidents[Deaths] )

Fatality Rate per 100 =
DIVIDE ( [Total Deaths], [Total Accidents], 0 ) * 100

YoY Accident Growth % =
VAR PrevYear =
    CALCULATE ( [Total Accidents], DATEADD ( Dim_Year[YearDate], -1, YEAR ) )
RETURN
    DIVIDE ( [Total Accidents] - PrevYear, PrevYear )</code></pre>
      <p>Using <code>Fatality Rate per 100</code> across all districts immediately surfaced why <strong>Palakkad (12.3 deaths per 100 accidents)</strong> required targeted severity intervention despite ranking 6th in raw accident volume.</p>

      <h2>Step 5: Pair executive KPI cards with purposeful slicers and drill-downs</h2>
      <p>Place top-level KPI cards (for example, <code>+79%</code> accident change vs. <code>+25%</code> death change from 2020–2025, and the <code>39%</code> top-5 district share) along the top banner. Pair them with one year-over-year trend chart, one geographic district map, and interactive year/district slicers so stakeholders can drill from state-wide trends down to an individual district in two clicks.</p>

      <h2>Step 6: Reconcile dashboard totals against source records</h2>
      <p>Before publishing, cross-check at least three aggregated totals (state grand total, single-year total, and one individual district) in Power BI directly against your SQL query or source PDF table. If any figure differs, debug the data model or join cardinality rather than patching a visual. For smaller teams that prefer spreadsheet deliverables, see how the same KPI-and-slicer architecture translates to Excel in the <a href="/projects/bike-sales-dashboard/">Bike Sales Excel Dashboard case study</a>.</p>`,
  },
  {
    slug: 'data-analyst-fresher-skills-checklist',
    title: 'Data Analyst Fresher Skills: A Practical Checklist',
    description:
      'Evidence-backed fresher data analyst checklist: Excel, SQL CTEs and window functions, Power BI DAX, Python Pandas cleaning, statistics, and proof projects.',
    h1: 'What skills does a data analyst fresher need?',
    section: 'Analytics Career & Methods',
    keywords: ['fresher data analyst skills', 'SQL joins CTEs window functions', 'Power BI DAX', 'Python Pandas data cleaning', 'Excel Pivot Tables XLOOKUP'],
    published: '2026-11-01',
    updated: '2026-12-13',
    answer:
      'A fresher data analyst needs six core capabilities backed by verifiable project evidence: Microsoft Excel (Power Query, Pivot Tables, XLOOKUP), SQL (joins, CTEs, window functions), a BI tool like Power BI (star schema and DAX), Python with Pandas for repeatable data cleaning, applied statistics (rates, variance, Z-scores), and concise stakeholder storytelling.',
    related: ['/projects/', 'Data analytics case studies portfolio'],
    body: `
      <h2>1. Microsoft Excel (Power Query, Pivot Tables &amp; XLOOKUP)</h2>
      <p>Most commercial teams still rely on Excel for day-to-day MIS reporting and stakeholder decks. Go beyond basic formulas: demonstrate <strong>Power Query</strong> transformations, <strong>XLOOKUP / VLOOKUP</strong> joins, linked <strong>Pivot Tables</strong>, interactive <strong>slicers</strong>, and executive KPI cards. In the <a href="/projects/bike-sales-dashboard/">Bike Sales Excel Dashboard</a> (1,000 Kaggle customer records, 56.36M total income), Pivot Charts and slicers revealed that North America drives 57% of income, Pacific 22%, and Bachelors buyers 31%.</p>

      <h2>2. SQL for Data Analysis (Joins, CTEs &amp; Window Functions)</h2>
      <p>Recruiters consistently test multi-table joins, <code>GROUP BY</code> with <code>HAVING</code>, Common Table Expressions (CTEs), and analytical <a href="https://www.postgresql.org/docs/current/tutorial-window.html" target="_blank" rel="noopener noreferrer">SQL window functions</a> such as <code>RANK() OVER</code> and <code>LAG()</code>. See how parallel window rankings compared volume against lethality (12.3 deaths per 100 in Palakkad) in the <a href="/articles/kerala-road-accident-analysis-sql-window-functions/">Kerala road accident SQL guide</a>.</p>

      <h2>3. Business Intelligence (Power BI Star Schema &amp; DAX)</h2>
      <p>Show that you can build a clean <a href="https://learn.microsoft.com/en-us/power-bi/guidance/star-schema" target="_blank" rel="noopener noreferrer">star schema</a> and write explicit DAX measures (<code>CALCULATE</code>, <code>DIVIDE</code>, YoY time-intelligence) instead of dragging raw flat files onto charts. Follow the six-step blueprint in the <a href="/articles/build-power-bi-dashboard-from-scratch/">Power BI dashboard guide</a>.</p>

      <h2>4. Python &amp; Automated Data Cleaning (Pandas, NumPy)</h2>
      <p>Real-world datasets arrive as messy PDFs, inconsistent district labels, duplicate IDs, and extreme outliers. Learn <a href="https://pandas.pydata.org/docs/user_guide/missing_data.html" target="_blank" rel="noopener noreferrer">Pandas data cleaning</a> so every rule is scriptable and auditable. In <a href="/projects/datasentrix/">DataSentrix</a>, Python and Django validation pipelines were tested on a <strong>200,000-row dataset</strong> for duplicates, nulls, and Z-score outliers and verified against an existing benchmark tool.</p>

      <h2>5. Applied Statistics &amp; Data Quality Validation</h2>
      <p>Focus on practical metrics business teams actually use: <strong>rates vs. raw counts</strong> (preventing volume bias), <strong>YoY / period variance</strong> (+79% crashes vs. +25% deaths), <strong>Z-score outlier detection</strong> (<code>z = (x - μ) / σ</code>), and <strong>source-total reconciliation</strong> so every dashboard ties back to raw records.</p>

      <h2>6. Proof Over Buzzwords: What Makes a Portfolio Stand Out</h2>
      <div class="table-wrap"><table>
        <thead><tr><th>Skill Area</th><th>Weak Signal</th><th>Strong Verifiable Signal</th></tr></thead>
        <tbody>
          <tr><td>Excel</td><td>"Proficient in MS Excel"</td><td>Published <a href="https://github.com/eraofemperor/Bike-Sales-Excel-Dashboard" target="_blank" rel="noopener noreferrer">.xlsx workbook &amp; dashboard</a> with slicers and quantified segment shares</td></tr>
          <tr><td>SQL &amp; Power BI</td><td>Screenshot of generic template</td><td>Reconciled multi-year government dataset with explicit SQL/DAX formulas and source link</td></tr>
          <tr><td>Python &amp; QA</td><td>Toy 50-row CSV notebook</td><td>Repeatable ETL quality rules benchmarked on 200,000 rows with functional accuracy checks</td></tr>
        </tbody>
      </table></div>
      <p>Explore all three end-to-end write-ups in the <a href="/projects/">data analytics case studies section</a>.</p>`,
  },
  {
    slug: 'how-to-hire-a-freelance-data-analyst',
    title: 'How to Hire a Freelance Data Analyst: Client Checklist',
    description:
      'A practical checklist for hiring a freelance data analyst or business analyst: scope, data access, deliverables, quality checks and what to ask first.',
    h1: 'How to hire a freelance data analyst: a practical checklist for clients',
    section: 'Freelance & Hiring Guides',
    keywords: ['hire freelance data analyst', 'freelance business analyst', 'freelance Power BI developer', 'data cleaning freelancer', 'freelance data analyst India'],
    published: '2026-12-14',
    updated: '2026-12-14',
    answer:
      'To hire a freelance data analyst, write down the business question and the decision it supports, prepare a sample of your data, agree the deliverables (cleaned dataset, analysis summary, dashboard) and the deadline, and ask how the analyst will check results against your source data. Reviewing past work and client feedback before you start reduces risk.',
    related: ['/freelance/', 'Freelance data analyst and business analyst services'],
    body: `
      <h2>1. What business question should the freelancer answer?</h2>
      <p>Start with the decision, not the tool. "Which regions drive most of our income?" or "Where do orders get delayed?" gives a freelance data analyst a clear target, while "make us a dashboard" does not. One or two questions per project keeps the scope, the price discussion and the delivery date realistic.</p>

      <h2>2. What data and access should you prepare?</h2>
      <ul class="principles">
        <li><strong>Raw files:</strong> CSV or Excel exports, database extracts, or PDF reports, plus a note on where each file came from.</li>
        <li><strong>A data dictionary:</strong> a short description of every column, its unit and its allowed values.</li>
        <li><strong>Known problems:</strong> duplicates, missing values, inconsistent labels or manual edits you already know about.</li>
        <li><strong>Sensitive fields:</strong> remove or mask personal data the analyst does not need.</li>
      </ul>

      <h2>3. Which deliverables should be agreed upfront?</h2>
      <div class="table-wrap"><table>
        <thead><tr><th>Stage</th><th>What you should receive</th><th>Typical tools</th></tr></thead>
        <tbody>
          <tr><td>Data cleaning</td><td>Cleaned dataset plus a log of what was removed or fixed</td><td>Python (Pandas), Power Query, SQL</td></tr>
          <tr><td>EDA &amp; statistical analysis</td><td>Summary of patterns, segments, outliers and variance, with the method explained</td><td>Python, Excel, SQL</td></tr>
          <tr><td>Business analysis</td><td>KPIs, findings and recommendations tied to your original question</td><td>Excel, Power BI</td></tr>
          <tr><td>Dashboard</td><td>Interactive Power BI or Excel file with slicers and drill-downs</td><td>Power BI, Excel Pivot Tables</td></tr>
        </tbody>
      </table></div>

      <h2>4. How can you check the quality of the analysis?</h2>
      <p>Ask the analyst to reconcile at least one total in the dashboard against the source file, and to explain any rows removed during cleaning. This is the same reconciliation step used in the <a href="/projects/kerala-road-accident-analysis/">Kerala road accident analysis</a>, where six years of yearly totals were checked against the published source before any ranking was done. If a freelancer cannot explain how a number was produced, treat it as a warning sign.</p>

      <h2>5. What should you look for in past work and feedback?</h2>
      <p>Look for case studies that show the problem, the method, the tools and the result, not only screenshots. A public workbook or repository you can open is stronger proof than a description. For example, the <a href="/projects/bike-sales-dashboard/">Bike Sales Excel dashboard</a> links to its dashboard screenshot and workbook on GitHub. Client feedback on delivery quality and timing matters too; see the verified review on the <a href="/freelance/#reviews">freelance reviews section</a>.</p>

      <h2>6. How do you start a freelance project with Akhil Shibu?</h2>
      <p>Email <a href="mailto:akhilshibu03@gmail.com">akhilshibu03@gmail.com</a> with your business goal, a short description of the data, and your deadline. Akhil reviews the scope and replies with next steps. Services include freelance data cleaning, EDA, statistical analysis, business analysis and Power BI or Excel dashboards. See the <a href="/freelance/">freelance data analyst and business analyst page</a> for details.</p>`,
  },
];

for (const a of ARTICLES) a.path = `/articles/${a.slug}/`;
