import { projects } from './projectsData.js';

function Projects() {
  const ordered = [
    ...projects.filter((p) => p.featured),
    ...projects.filter((p) => !p.featured),
  ];

  return (
    <section id="projects" className="section">
      <h2>Projects</h2>
      <p className="section-intro">
        A focused selection of real work — AI systems and shipped apps end to end.
      </p>

      <div className="grid projects-grid">
        {ordered.map((project, idx) => (
          <div
            className={`card project-card ${project.featured ? 'featured-card bento-wide' : ''}`}
            key={project.id}
          >
            <span className="project-index" aria-hidden="true">
              {String(idx + 1).padStart(2, "0")}
            </span>
            <div className="card-header">
              <h4>{project.title}</h4>
              {project.featured && <span className="featured-badge">Featured</span>}
            </div>
            <p className="project-desc">{project.description}</p>
            <div className="tech-stack">
              {project.tech.map((t, i) => (
                <span key={i} className="tech-tag">
                  {t}
                </span>
              ))}
            </div>
            <div className="project-links">
              {project.link && project.link !== "#" && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link live-link"
                >
                  Live Demo
                </a>
              )}
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link github-link"
                >
                  GitHub
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
