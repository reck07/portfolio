import Socials from './Socials';
import Terminal from './Terminal';

function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero-content">
        <div className="hero-kicker">
          Hi, my name is
        </div>
        <h1 className="hero-title">Md Abdul <span className="name-accent">Haseeb Sagri</span></h1>
        <h2 className="hero-role">Full-Stack & ML Engineer — seeking engineer roles</h2>
        <p className="hero-summary">
          Python developer and AI/ML builder shipping practical, working tools end to end — from
          React &amp; Flask apps to ML models deployed behind production REST APIs.
        </p>
        <div className="btn-group">
          <a href="#projects" className="btn-primary">View Projects</a>
          <a href="#contact" className="btn-secondary">Get in Touch</a>
        </div>
        <Socials className="social-links-inline" />
      </div>

      <div className="hero-visual">
        <div className="hero-avatar-wrap">
          <img
            className="hero-avatar"
            src="/1764517391554.jpg"
            alt="Portrait of Md Abdul Haseeb Sagri"
            width="280"
            height="280"
            loading="eager"
          />
        </div>
        <Terminal />
      </div>

      <a href="#about" className="hero-scroll" aria-label="Scroll to about section">
        <span className="hero-scroll-dot" />
      </a>
    </section>
  );
}
export default Hero;