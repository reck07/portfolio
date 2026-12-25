const certificates = [
  {
    title: "Generative AI with Google Cloud",
    issuer: "Udacity",
    year: "2026",
    href: "https://www.udacity.com/certificate/e/e0641aac-798f-11ee-9479-07c2c432e50f",
  },
  {
    title: "NPTEL Elite — Internet of Things",
    issuer: "IIT Kharagpur · 75%",
    year: "2025",
  },
  {
    title: "Data Analytics Job Simulation",
    issuer: "Deloitte via Forage",
    year: "2025",
  },
  {
    title: "Cloud Application Developer (NSQF Level 5)",
    issuer: "Rooman",
    year: "2025",
  },
  {
    title: "Python Full Stack Developer Training",
    issuer: "QSpiders",
    year: "2025",
  },
  {
    title: "Automation and IoT Certificate of Skill",
    issuer: "GTTC",
    year: "2024",
  },
  {
    title: "Career Skills in Data Analytics",
    issuer: "LinkedIn Learning",
    year: "2024",
  },
  {
    title: "Innovation and Design Thinking",
    issuer: "ISTE",
    year: "2023",
  },
];

function CertRow({ cert }) {
  const body = (
    <>
      <div className="cert-main">
        <h3 className="cert-title">{cert.title}</h3>
        <p className="cert-issuer">{cert.issuer}</p>
      </div>
      <div className="cert-side">
        {cert.href && (
          <span className="cert-view">
            View <span aria-hidden="true">↗</span>
          </span>
        )}
        <span className="cert-year">{cert.year}</span>
      </div>
    </>
  );

  if (cert.href) {
    return (
      <a
        className="cert-link"
        href={cert.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${cert.title}, ${cert.issuer}, ${cert.year} — view certificate in a new tab`}
      >
        {body}
      </a>
    );
  }

  return <div className="cert-row-inner">{body}</div>;
}

function Certificates() {
  return (
    <section id="certificates" className="section certificates" aria-labelledby="certificates-title">
      <div className="container">
        <div className="cert-head">
          <span className="eyebrow">Certificates</span>
          <h2 id="certificates-title" className="section-title">
            Courses &amp; credentials.
          </h2>
        </div>

        <ul className="cert-list">
          {certificates.map((cert) => (
            <li key={cert.title} className="cert-row">
              <CertRow cert={cert} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Certificates;
