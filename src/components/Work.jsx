const projects = [
  {
    id: "kitab",
    index: "01",
    title: "Kitab",
    kind: "Notebook app · Web & Android",
    image: "/work/kitab.jpg",
    alt: "Kitab notebook app showing a note on SQL joins in a dark, warm editor",
    what: "A notebook that works offline and syncs to the cloud.",
    how: "React, Capacitor, SQLite and Supabase — I solved the local and cloud sync conflicts.",
    tools: ["React", "Capacitor", "SQLite", "Supabase"],
    live: "https://kitab-sable.vercel.app/",
    code: "https://github.com/reck07/kitab",
  },
  {
    id: "money-manager",
    index: "02",
    title: "Money Manager",
    kind: "Personal finance web app",
    image: "/work/money-manager.jpg",
    alt: "Money Manager dashboard with a bold red header, monthly totals and an add-transaction panel",
    what: "A money tracker with Excel and Power BI style calculations in a web app.",
    how: "Rebuilt spreadsheet logic as clean app logic, then debugged it with AI help.",
    tools: ["JavaScript", "Excel logic", "Power BI style"],
    live: "https://reck07-moneymanager.vercel.app/",
    code: null,
  },
  {
    id: "pantech-marine",
    index: "03",
    title: "Pantech Marine",
    kind: "Client website · Marine surveyors",
    image: "/work/pantech.jpg",
    alt: "Pantech Marine Group website hero: Trusted Marine Surveyors and Consultants, serving the Gulf since 1982",
    what: "A multi-page client website, handled from build to deployment.",
    how: "React, TypeScript and Tailwind — I optimised assets to improve load speed.",
    tools: ["React", "TypeScript", "Tailwind"],
    live: "https://pantech-marine.vercel.app/",
    code: "https://github.com/reck07/PANTECH_MARINE",
  },
  {
    id: "smart-farming",
    index: "04",
    title: "Smart Farming",
    kind: "Machine learning · Crop recommendation",
    image: "/work/smart-farming.jpg",
    alt: "Smart Farming sample prediction: soil and weather values producing a recommended crop of Rice",
    what: "Suggests a crop from soil and weather values, to help with crop choice.",
    how: "Random Forest in scikit-learn, served with Flask. 90% accuracy on 2,200+ samples.",
    tools: ["Python", "scikit-learn", "Random Forest", "Flask"],
    live: null,
    code: "https://github.com/reck07/Crop_recommendation_System",
  },
];

const moreBuilds = [
  {
    title: "AI Data Entry Agent",
    description: "Turns speech into clean Excel files to cut manual typing.",
    href: "https://github.com/reck07/AI-Powered-Data-Entry-Agent",
    kind: "Code",
  },
  {
    title: "NSE Stock Analysis",
    description: "Finds late-day volume spikes and calculates VWAP.",
    href: "https://github.com/reck07/Nse-stock-analysis",
    kind: "Code",
  },
  {
    title: "Flask Photo Gallery",
    description: "New images appear without editing HTML.",
    href: "https://github.com/reck07/photo-gallery",
    kind: "Code",
  },
  {
    title: "Bismil Shop",
    description: "My first website, where I learned CSS layout and Flexbox.",
    href: "https://reck07.github.io/bismil-shop/",
    kind: "Live site",
  },
];

function Work() {
  return (
    <section id="work" className="section work" aria-labelledby="work-title">
      <div className="container">
        <div className="work-head">
          <div>
            <span className="eyebrow">Work</span>
            <h2 id="work-title" className="section-title">
              Things I&rsquo;ve built.
            </h2>
          </div>
          <p>
            Four builds where data, design and code meet — from a private notebook to a crop
            recommendation model.
          </p>
        </div>

        <div className="work-list">
          {projects.map((project) => (
            <article key={project.id} className="work-row" aria-labelledby={`${project.id}-title`}>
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
                  {project.index} / 04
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
            <p className="more-sub">Smaller experiments — each one taught me something.</p>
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
