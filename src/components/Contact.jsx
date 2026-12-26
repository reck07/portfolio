import { EMAIL, PHONE, RESUME_URL, SOCIAL_LINKS } from "../data";

function Spark() {
  return (
    <svg className="contact-star" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <path d="M50 2c4 30 18 44 48 48-30 4-44 18-48 48-4-30-18-44-48-48 30-4 44-18 48-48Z" fill="currentColor" />
    </svg>
  );
}

function Contact() {
  const year = new Date().getFullYear();

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="container">
        <div className="contact-top">
          <span className="eyebrow">Contact</span>
          <span className="contact-status">
            <i aria-hidden="true" />
            Open to remote &amp; relocation
          </span>
        </div>

        <h2 id="contact-title" className="contact-title">
          Let&rsquo;s work
          <span className="contact-title-second">
            together
            <Spark />
          </span>
        </h2>

        <div className="contact-body">
          <div>
            <span className="contact-label">Drop me a line</span>
            <a className="contact-email" href={`mailto:${EMAIL}`}>
              {EMAIL}
              <span aria-hidden="true">↗</span>
            </a>
            <a className="contact-phone" href="tel:+919035711448">
              {PHONE}
            </a>
          </div>

          <div>
            <p className="contact-note">
              Analyst at eClerx — SQL, Excel, Power BI and Python for validated reporting and
              dashboards. App building on the side. Based in New Panvel, Mumbai — open to remote
              and relocation, including Europe.
            </p>
            <a className="pill pill-lime contact-resume" href={RESUME_URL} download>
              Download resume <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>

        <div className="contact-links">
          <span className="contact-label">Elsewhere</span>
          <ul className="contact-socials">
            {SOCIAL_LINKS.map((link) => (
              <li key={link.label}>
                <a href={link.href} target="_blank" rel="noopener noreferrer">
                  {link.label} <span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <footer className="site-footer">
          <p>© {year} MD Abdul Haseeb Sagri</p>
          <p>New Panvel, Mumbai · India</p>
          <a href="#hero">
            Back to top <span aria-hidden="true">↑</span>
          </a>
        </footer>
      </div>
    </section>
  );
}

export default Contact;
