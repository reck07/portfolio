import SectionHeading from "./SectionHeading";

const skillGroups = [
  {
    title: "Analyse",
    blurb: "Turn raw data into clear answers.",
    items: ["SQL", "Excel", "Power BI", "Power Query", "ETL", "Data cleaning", "KPI reporting"],
  },
  {
    title: "Build",
    blurb: "Ship the product end to end.",
    items: ["Python", "JavaScript", "TypeScript", "React", "Flask", "Django", "REST APIs"],
  },
  {
    title: "ML",
    blurb: "Practical models, not just demos.",
    items: ["Pandas", "NumPy", "Scikit-learn", "Tesseract OCR"],
  },
  {
    title: "Ship",
    blurb: "Get it live and keep it running.",
    items: ["Git", "GitHub", "Vercel", "Docker", "Supabase", "Capacitor"],
  },
];

function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <div className="container">
        <SectionHeading
          index="04"
          label="Skills"
          title="Skills"
          titleId="skills-title"
          subtitle="The tools I reach for, grouped by how I use them."
        />

        <div className="skills-grid">
          {skillGroups.map((group, index) => (
            <article key={group.title} className="skill-card reveal">
              <div className="skill-card-head">
                <span className="skill-index" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="skill-title">{group.title}</h3>
                  <p className="skill-blurb">{group.blurb}</p>
                </div>
              </div>
              <ul className="skill-list" aria-label={`${group.title} skills`}>
                {group.items.map((item) => (
                  <li key={item} className="skill-chip">
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
