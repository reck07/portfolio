import { missionStatement } from "./projectsData.js";

function About() {
  return (
    <section id="about" className="section">
      <div className="about-content">
        <h2>About Me</h2>
        <p className="about-lead">
          Full-Stack & ML Engineer building AI-powered tools and practical apps that solve real problems.
        </p>
        <p className="about-subtitle">
          I turn everyday problems into working software. What I bring:
        </p>
        <ul className="about-list">
          <li>Full-Stack development — Python, React, Flask & SQLite shipped end to end</li>
          <li>ML prediction systems — a crop model at 90% accuracy on 2,200+ soil samples</li>
          <li>AI automation — speech-to-text pipelines that cut manual data-entry hours</li>
          <li>Data engineering — VWAP detection, trend analysis, and clean data pipelines</li>
        </ul>
        <p className="about-body">
          I publish cross-platform apps (Web + Android), deploy machine-learning models
          behind REST APIs, and automate real workflows end to end. I am seeking{" "}
          <strong>Full Stack &amp; ML Engineer</strong> roles — open to remote or relocation.
        </p>
        <div className="mission-card">
          <h3>Mission</h3>
          <p>{missionStatement}</p>
        </div>
        <div className="about-cta">
          <a href="/resume.pdf" download className="btn-ghost">Download Resume</a>
        </div>
      </div>
    </section>
  );
}
export default About;