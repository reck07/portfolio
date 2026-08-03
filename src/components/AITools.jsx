import { aiTools } from "./aiToolsData.js";

function AI_Tools() {
  return (
    <section id="ai-tools" className="section">
      <h2>AI Tools I Use</h2>
      <p className="section-intro">
        The modern AI toolkit I rely on — from writing and coding to design, video, and voice.
      </p>
      <div className="tools-grid">
        {aiTools.map((tool) => (
          <a
            key={tool.name}
            href={tool.url}
            target="_blank"
            rel="noopener noreferrer"
            className="tool-card"
          >
            <div className="tool-card-top">
              <span className="tool-name">{tool.name}</span>
              <span className="tool-arrow" aria-hidden="true">↗</span>
            </div>
            <p className="tool-desc">{tool.description}</p>
          </a>
        ))}
      </div>
    </section>
  );
}

export default AI_Tools;