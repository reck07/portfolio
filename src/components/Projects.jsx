import { useState } from "react";
import SectionHeading from "./SectionHeading";

const showcaseProjects = [
  {
    id: "kitab",
    tab: "Kitab",
    title: "Kitab — Notebook App",
    badge: "Web & Android",
    what: "A notebook that works offline and syncs to the cloud.",
    how: "React, Capacitor, SQLite, Supabase. Solved local and cloud sync conflicts.",
    tech: ["React", "Capacitor", "SQLite", "Supabase"],
    live: "https://kitab-sable.vercel.app/",
    code: "https://github.com/reck07/kitab",
  },
  {
    id: "money-manager",
    tab: "Money Manager",
    title: "Money Manager",
    badge: "Web App",
    what: "A browser-based tracker for monthly income, expenses and assets, with a 6-month trend.",
    how: "JavaScript, Supabase and Excel export. Savings rate, category share, average spend per day, top category and a recurring-category note; no statistical anomaly model.",
    tech: ["JavaScript", "Supabase", "SQL", "Excel export"],
    live: "https://reck07-moneymanager.vercel.app/",
    code: null,
  },
  {
    id: "pantech-marine",
    tab: "Pantech Marine",
    title: "Pantech Marine Services",
    badge: "Client project · under review",
    what: "A multi-page client website, handled from build to deployment.",
    how: "React, TypeScript, Tailwind. Optimised assets to improve load speed.",
    tech: ["React", "TypeScript", "Tailwind"],
    live: "https://pantech-marine.vercel.app/",
    code: "https://github.com/reck07/PANTECH_MARINE",
  },
  {
    id: "smart-farming",
    tab: "Smart Farming",
    title: "Smart Farming — Crop Recommendation",
    badge: "Machine Learning · Flask",
    what: "Suggests a crop from soil and weather values, to help with crop choice.",
    how: "Random Forest, Flask. 99.3% accuracy (437/440) on the held-out 20% split; majority baseline 2.5%, logistic regression 96.4%; 2,200-row dataset.",
    tech: ["Python", "Scikit-learn", "Random Forest", "Flask"],
    live: null,
    code: "https://github.com/reck07/Crop_recommendation_System",
  },
];

const moreProjects = [
  {
    title: "AI Data Entry Agent",
    description: "Turns speech into clean Excel files to cut manual typing.",
    href: "https://github.com/reck07/AI-Powered-Data-Entry-Agent",
    kind: "Code",
  },
  {
    title: "NSE Stock Analysis",
    description: "Finds late-day volume spikes and compares price with the 30-min VWAP.",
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
    kind: "Live",
  },
];

function Projects() {
  const [activeId, setActiveId] = useState(showcaseProjects[0].id);
  const active = showcaseProjects.find((project) => project.id === activeId) ?? showcaseProjects[0];
  const displayUrl = active.live
    ? active.live.replace(/^https?:\/\//, "").replace(/\/$/, "")
    : "POST /predict · Random Forest · Flask";

  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="container">
        <SectionHeading
          index="02"
          label="Projects"
          title="Projects"
          titleId="projects-title"
          subtitle="A closer look at four things I've built, from data cleaning and machine learning to shipped web and Android apps."
        />

        <div className="project-window reveal">
          <div className="window-tabs" role="group" aria-label="Featured projects">
            <span className="window-dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <div className="window-tab-scroll">
              {showcaseProjects.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  className={`window-tab ${activeId === project.id ? "is-active" : ""}`}
                  aria-pressed={activeId === project.id}
                  onClick={() => setActiveId(project.id)}
                >
                  {project.tab}
                </button>
              ))}
            </div>
          </div>

          <div className="window-bar">
            <div className="window-url">
              <svg
                viewBox="0 0 24 24"
                width="14"
                height="14"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="5" y="11" width="14" height="10" rx="2" />
                <path d="M8 11V7a4 4 0 0 1 8 0v4" />
              </svg>
              <span>{displayUrl}</span>
            </div>

            <div className="window-actions">
              {active.live && (
                <a
                  className="btn btn-primary btn-sm"
                  href={active.live}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Live <span aria-hidden="true">↗</span>
                </a>
              )}
              {active.code && (
                <a
                  className="btn btn-secondary btn-sm"
                  href={active.code}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Code <span aria-hidden="true">↗</span>
                </a>
              )}
            </div>
          </div>

          <div className="window-body" aria-live="polite">
            <div className="window-preview">
              {active.live ? (
                <>
                  <div className="preview-frame">
                    <iframe
                      key={active.id}
                      src={active.live}
                      title={`${active.title} live preview`}
                      loading="lazy"
                    />
                  </div>
                  <p className="preview-note">
                    Preview not loading?{" "}
                    <a href={active.live} target="_blank" rel="noopener noreferrer">
                      Open the live site <span aria-hidden="true">↗</span>
                    </a>
                  </p>
                </>
              ) : (
                <div className="preview-frame preview-model" aria-label={`${active.title} sample prediction`}>
                  <div className="model-head">
                    <span className="model-method">POST</span>
                    <span className="model-path">/predict</span>
                    <span className="model-status">sample</span>
                  </div>
                  <pre className="model-code">{`{
  "N": 90, "P": 42, "K": 43,
  "temperature": 20.8, "humidity": 82,
  "rainfall": 202.9, "pH": 6.5
}`}</pre>
                  <div className="model-result">
                    <span className="model-result-label">Predicted crop</span>
                    <span className="model-result-value">rice</span>
                    <span className="model-result-meta">Random Forest · 99.3% hold-out accuracy</span>
                  </div>
                </div>
              )}
            </div>

            <div className="window-info">
              <span className="window-badge">{active.badge}</span>
              <h3 className="window-title">{active.title}</h3>

              <dl className="window-details">
                <div>
                  <dt>What</dt>
                  <dd>{active.what}</dd>
                </div>
                <div>
                  <dt>How</dt>
                  <dd>{active.how}</dd>
                </div>
              </dl>

              <ul className="window-tech" aria-label="Tech stack">
                {active.tech.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="more-projects">
          <div className="more-head reveal">
            <h3 className="more-title">More projects</h3>
            <p className="more-sub">Smaller builds and experiments — each one taught me something.</p>
          </div>

          <div className="more-grid">
            {moreProjects.map((project) => (
              <a
                key={project.title}
                className="more-card reveal"
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="more-card-top">
                  <h4 className="more-card-title">{project.title}</h4>
                  <span className="more-card-arrow" aria-hidden="true">
                    ↗
                  </span>
                </div>
                <p className="more-card-desc">{project.description}</p>
                <span className="more-card-link">
                  {project.kind === "Live" ? "Live site" : "View code"}{" "}
                  <span aria-hidden="true">↗</span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Projects;
