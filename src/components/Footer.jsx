import Socials from "./Socials";

const footerLinks = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "journey", label: "Journey" },
  { id: "techbytez", label: "TechBytez" },
  { id: "certificates", label: "Certificates" },
  { id: "contact", label: "Contact" },
];

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <a href="#hero" className="brand brand--footer" aria-label="MD Abdul Haseeb Sagri — back to top">
              <span className="brand-mark" aria-hidden="true">
                HS
              </span>
              <span className="brand-name">Haseeb Sagri</span>
            </a>
            <p className="footer-tagline">Data Analyst at eClerx. Python, ML and app builder.</p>
          </div>

          <nav className="footer-nav" aria-label="Footer">
            {footerLinks.map((link) => (
              <a key={link.id} href={`#${link.id}`}>
                {link.label}
              </a>
            ))}
          </nav>

          <div className="footer-socials">
            <Socials className="socials" />
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {year} MD Abdul Haseeb Sagri. All rights reserved.</p>
          <p>New Panvel, Mumbai · Open to remote and relocation</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
