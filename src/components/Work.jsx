const projects = [
  {
    id: "smart-farming",
    index: "01",
    title: "Smart Farming",
    kind: "Machine learning · Crop recommendation",
    image: "/work/smart-farming.jpg",
    alt: "Smart Farming sample prediction: soil and weather values producing a recommended crop of Rice",
    what: "Suggests a crop from soil and weather values, and makes it clear when the prediction deserves a second look.",
    how: "Trained a 100-tree Random Forest in scikit-learn on the 2,200-row crop_recommendation dataset — 22 crops, 7 soil/weather features, 100 rows per crop. On the held-out 20% split (440 rows, random_state=42), accuracy was 99.3% (437/440); train accuracy was 100%, so the held-out score is the one to quote.",
    lens: [
      "Feature importance: rainfall (22.7%), humidity (21.1%), K (18.1%), P (14.4%) and N (10.9%) carry most splits; temperature (7.6%) and pH (5.2%) add less.",
      "Baseline comparison on the same 440-row hold-out: majority-class 2.5%, scaled logistic regression 96.4%, Random Forest 99.3% (437/440) — only three test errors.",
      "Misclassified-crop trade-offs: the 3 test errors were rice → jute (×2) and mothbeans → lentil (×1), both agronomically close. A low-confidence result should say “check with an agronomist”, not guess.",
    ],
    tools: ["Python", "pandas", "scikit-learn", "Random Forest", "Flask"],
    live: null,
    code: "https://github.com/reck07/Crop_recommendation_System",
  },
  {
    id: "nse-stock-analysis",
    index: "02",
    title: "NSE Stock Analysis",
    kind: "Market analytics · Python + pandas",
    image: "/work/nse-chart.png",
    alt: "TCS one-minute price and volume chart for 24 December 2026, 15:00–15:30 IST, with the 4.25× volume spike at 15:08 marked and the 30-min VWAP line at ₹2,471.99",
    what: "Checks the last 30 minutes of an NSE session (15:00–15:30 IST) for unusual volume spikes and compares price with the 30-min VWAP.",
    how: "Pulls 1-minute candles with yfinance and pandas, then flags any minute where volume is at least 2× the previous 5-minute average. The 5-minute price move is labelled as increase, decrease or constant using a ±0.2% threshold.",
    finding:
      "Sample run, 24 Dec 2026: TCS printed a 4.25× volume spike at 15:08 while price rose 0.10% to ₹2,475.30, above the 30-min VWAP of ₹2,471.99. RELIANCE’s 2.39× spike at 15:16 was flat (+0.05%) and sat right on its 30-min VWAP (₹1,227.94) — volume alone is not accumulation.",
    lens: [
      "Read: price direction and distance from the 30-min VWAP separate a real late-session push from a noisy print.",
      "Caveat: a single session is a screen, not a signal; validate spikes across days before acting on them.",
    ],
    tools: ["Python", "pandas", "yfinance"],
    live: null,
    code: "https://github.com/reck07/Nse-stock-analysis",
  },
  {
    id: "money-manager",
    index: "03",
    title: "Money Manager",
    kind: "Personal finance · Cash-flow analytics + web app",
    image: "/work/money-manager.jpg",
    alt: "Money Manager dashboard with a bold red header, monthly totals and an add-transaction panel",
    what: "A monthly cash-flow tracker for income, expenses and assets — built around savings rate, category share and a 6-month trend rather than raw totals.",
    how: "Runs in the browser, saves locally or to Supabase, and exports a real Excel workbook with transactions, category totals and the 6-month trend. Analysis is descriptive: savings rate, category share, average spend per day, top category, a 6-month income-versus-spending chart and a recurring-category note when an expense category appears 3+ times.",
    lens: [
      "Cash-flow metrics: savings rate, category share, average spend per day, top category and a 6-month income-versus-spending trend.",
      "Insights in the app: a month-over-month savings-change toast, category-share bars and a “Recurring pattern” note; assets track invested, current value and gain/loss.",
      "Boundary: the app does not run a statistical anomaly model or income-band cohorts. Case study 02 is a separate SQL review queue on synthetic data using 3× the category-month average.",
    ],
    tools: ["JavaScript", "Supabase", "SQL", "Excel (.xlsx)"],
    live: "https://reck07-moneymanager.vercel.app/",
    code: null,
  },
];

const moreBuilds = [
  {
    title: "Kitab — Notebook Pro",
    description: "Offline-first notebook with local saves and cloud sync. React, Capacitor, SQLite and Supabase.",
    href: "https://github.com/reck07/kitab",
    kind: "Code",
  },
  {
    title: "Pantech Marine",
    description: "Multi-page marine surveyors website, built and deployed with React, TypeScript and Tailwind.",
    href: "https://pantech-marine.vercel.app/",
    kind: "Live site",
  },
  {
    title: "AI Data Entry Agent",
    description: "Turns speech into clean Excel files with Python, SpeechRecognition and pandas.",
    href: "https://github.com/reck07/AI-Powered-Data-Entry-Agent",
    kind: "Code",
  },
  {
    title: "Flask Photo Gallery",
    description: "JSON-driven gallery — new images appear without editing HTML. Python and Flask.",
    href: "https://github.com/reck07/photo-gallery",
    kind: "Code",
  },
];

function Work() {
  return (
    <section id="work" className="section work" aria-labelledby="work-title">
      <div className="container">
        <div className="work-head">
          <div>
            <span className="eyebrow">Analyst projects</span>
            <h2 id="work-title" className="section-title">
              Things I&rsquo;ve built.
            </h2>
          </div>
          <p>
            Three analyst builds — a crop model, a late-session market check and a cash-flow tracker.
            Each one shows the question, the method and what the numbers actually say.
          </p>
        </div>

        <div className="work-list">
          {projects.map((project) => (
            <article key={project.id} id={project.id} className="work-row" aria-labelledby={`${project.id}-title`}>
              <div className="work-media">
                <img
                  src={project.image}
                  alt={project.alt}
                  width="1440"
                  height="900"
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <div className="work-info">
                <span className="work-index" aria-hidden="true">
                  {project.index} / {String(projects.length).padStart(2, "0")}
                </span>
                <h3 id={`${project.id}-title`} className="work-title">
                  {project.title}
                </h3>
                <p className="work-kind">{project.kind}</p>

                <div className="work-lines">
                  <p className="work-line">
                    <span className="work-tag">What</span>
                    {project.what}
                  </p>
                  <p className="work-line">
                    <span className="work-tag">How</span>
                    {project.how}
                  </p>
                </div>

                {project.finding && (
                  <div className="work-finding">
                    <span className="work-finding-tag">Finding</span>
                    <p>{project.finding}</p>
                  </div>
                )}

                {project.lens && (
                  <div className="work-lens">
                    <h4 className="work-lens-title">Analyst lens</h4>
                    <ul className="work-lens-list">
                      {project.lens.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <ul className="work-tools" aria-label={`Tools used for ${project.title}`}>
                  {project.tools.map((tool) => (
                    <li key={tool} className="work-tool">
                      {tool}
                    </li>
                  ))}
                </ul>

                <div className="work-links">
                  {project.live && (
                    <a
                      className="pill pill-ink"
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open the live ${project.title} site in a new tab`}
                    >
                      Live <span aria-hidden="true">↗</span>
                    </a>
                  )}
                  {project.code && (
                    <a
                      className="pill pill-outline-ink"
                      href={project.code}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View the ${project.title} code on GitHub in a new tab`}
                    >
                      Code <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="more-builds">
          <div className="more-head">
            <h3 className="more-title">More builds</h3>
            <p className="more-sub">Product and client work that keeps the build skills sharp.</p>
          </div>
          <div className="more-grid">
            {moreBuilds.map((item) => (
              <a
                key={item.title}
                className="more-item"
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <h4 className="more-item-title">{item.title}</h4>
                <span className="more-item-arrow" aria-hidden="true">
                  ↗
                </span>
                <p className="more-item-desc">{item.description}</p>
                <span className="more-item-kind">
                  {item.kind}
                  <span className="visually-hidden"> (opens in a new tab)</span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Work;
