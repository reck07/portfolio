const facts = [
  {
    label: "What",
    text: "I clean data with SQL and Excel, build Power BI dashboards, and make web and Android apps with React and Python.",
  },
  {
    label: "Why",
    text: "I build simple tools for real problems — not just projects for a portfolio.",
  },
  {
    label: "How",
    text: "Understand the problem, clean the data, build it, test it, deploy it.",
  },
];

function About() {
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="container">
        <span className="eyebrow">About</span>

        <h2 id="about-title" className="about-big">
          I&rsquo;m Haseeb — a Computer Science and Design graduate and Data Analyst at eClerx who
          turns <span className="about-mark">messy data</span> into reports, dashboards and apps
          that help people <span className="about-highlight">decide and act.</span>
        </h2>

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
