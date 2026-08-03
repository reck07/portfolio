import { education, certifications } from './projectsData.js';

const journey = [
  {
    year: "2022",
    title: "Started BE in Computer Science",
    detail: "Began my degree at PDA College of Engineering, laying strong foundations in Python, SQL, and data structures.",
  },
  {
    year: "2023",
    title: "First Internship — IoT Automation",
    detail: "At Government Tool Room, designed IoT-based automation workflows with real-time sensor monitoring.",
  },
  {
    year: "2024",
    title: "Cloud Engineering Internship",
    detail: "At Rooman Technologies, deployed scalable cloud apps using IBM technologies and AWS architecture.",
  },
  {
    year: "2025",
    title: "Graduated & Built AI Systems",
    detail: "Graduated from VTU and built my Smart Farming ML system — 90% crop prediction accuracy.",
  },
  {
    year: "2026",
    title: "Currently Building",
    detail: "Publishing the Kitab notebook app for Android and Web, and exploring deeper AI automation.",
  },
];

function Journey() {
  return (
    <section id="journey" className="section">
      <h2>My Journey</h2>
      <p className="section-intro">
        From engineering student to building real AI-powered products.
      </p>
      <div className="journey-list">
        {journey.map((item, index) => (
          <div key={index} className="journey-row">
            <span className="journey-year">{item.year}</span>
            <div className="journey-card">
              <h3 className="journey-title">{item.title}</h3>
              <p className="journey-detail">{item.detail}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="journey-education">
        {education.map((edu, index) => (
          <div key={index} className="education-card">
            <h3 className="education-degree">{edu.degree}</h3>
            <p className="education-school">{edu.school}</p>
            <p className="education-year">{edu.year}</p>
          </div>
        ))}
      </div>
      <div className="certifications-panel">
        <h3 className="certifications-title">Certifications</h3>
        <div className="skills-list certifications-list">
          {certifications.map((cert) => (
            <span key={cert} className="skill-badge">{cert}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Journey;
