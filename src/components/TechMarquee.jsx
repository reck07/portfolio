const techItems = [
  "Python",
  "React",
  "TypeScript",
  "Flask",
  "Scikit-learn",
  "Pandas",
  "SQLite",
  "Supabase",
  "Capacitor",
  "Tesseract OCR",
  "Node.js",
  "Git",
  "Vercel",
  "Docker",
];

function TechMarquee() {
  const doubled = [...techItems, ...techItems];
  return (
    <div className="tech-marquee" aria-hidden="true">
      <div className="tech-marquee-track">
        {doubled.map((tech, i) => (
          <span className="tech-marquee-item" key={i}>
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}

export default TechMarquee;