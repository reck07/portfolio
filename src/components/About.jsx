const facts = [
  {
    label: "What",
    text: "I clean and validate data with SQL, Excel and Python, build Power BI dashboards, and automate recurring reports so decisions rest on numbers people trust.",
  },
  {
    label: "Why",
    text: "I like turning a stakeholder question into a check they can repeat — not just a one-off chart.",
  },
  {
    label: "How",
    text: "Frame the business question, profile and QA the data, write the SQL or model, visualise the answer, then automate the refresh.",
  },
];

const toolkit = [
  { skill: "SQL", use: "Joins, CTEs, window functions, data-quality checks" },
  { skill: "Excel", use: "Pivot Tables, Power Query, lookup and validation workflows" },
  { skill: "Power BI", use: "Data model, DAX measures, dashboard design" },
  { skill: "Python", use: "pandas for cleaning, profiling and exploratory analysis" },
];

function About() {
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="container">
        <span className="eyebrow">About</span>

        <h2 id="about-title" className="about-big">
          I&rsquo;m Haseeb — an <span className="about-mark">Analyst at eClerx</span> with a
          Computer Science and Design degree. I use SQL, Excel, Power BI and Python to turn{" "}
          <span className="about-mark">messy data</span> into validated reports and dashboards that
          help people <span className="about-highlight">decide and act.</span>
        </h2>

        <div className="toolkit" aria-labelledby="toolkit-title">
          <div className="toolkit-head">
            <h3 id="toolkit-title" className="toolkit-title">
              Analyst toolkit
            </h3>
            <p className="toolkit-sub">The tools I use day to day — and can answer questions on.</p>
          </div>
          <ul className="toolkit-list">
            {toolkit.map((item) => (
              <li key={item.skill} className="toolkit-item">
                <span className="toolkit-skill">{item.skill}</span>
                <span className="toolkit-use">{item.use}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="about-facts">
          {facts.map((fact) => (
            <div key={fact.label} className="about-fact">
              <h3 className="about-fact-label">{fact.label}</h3>
              <p>{fact.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;
