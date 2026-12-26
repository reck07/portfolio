import { useEffect, useState } from "react";
import { RESUME_URL } from "../data";

const links = [
  { label: "About", href: "#about" },
  { label: "BI & SQL", href: "#case-studies" },
  { label: "Work", href: "#work" },
  { label: "Journey", href: "#journey" },
  { label: "TechBytez", href: "#techbytez" },
  { label: "Certificates", href: "#certificates" },
];

function Navbar() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  // Transparent over the espresso hero, solid cream once the hero scrolls away.
  useEffect(() => {
    const update = () => {
      const hero = document.getElementById("hero");
      const heroHeight = hero ? hero.offsetHeight : window.innerHeight;
      setSolid(window.scrollY > Math.max(heroHeight - 76, 120));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  // Lock the page and close on Escape while the mobile menu is open.
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Close the menu if the viewport grows to desktop size.
  useEffect(() => {
    const media = window.matchMedia("(min-width: 1021px)");
    const onChange = (event) => {
      if (event.matches) setOpen(false);
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  const close = () => setOpen(false);

  return (
    <header className={`site-header ${solid ? "is-solid" : "on-hero"}`}>
      <div className="site-header-inner container">
        <a className="brand" href="#hero" onClick={close} aria-label="MD Abdul Haseeb Sagri — back to top">
          <span className="brand-dot" aria-hidden="true" />
          <span className="brand-name">MD Abdul Haseeb Sagri</span>
        </a>

        <nav className="desktop-nav" aria-label="Primary">
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <a className="pill header-resume" href={RESUME_URL} download>
            Resume <span aria-hidden="true">↓</span>
          </a>
          <a className="pill header-contact" href="#contact">
            Contact
          </a>
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            <span aria-hidden="true" />
            <span aria-hidden="true" />
          </button>
        </div>
      </div>

      {open && (
        <div className="mobile-menu" id="mobile-menu">
          <nav className="mobile-nav" aria-label="Mobile">
            {links.map((link, index) => (
              <a key={link.href} href={link.href} onClick={close}>
                <span className="mobile-nav-num" aria-hidden="true">
                  0{index + 1}
                </span>
                {link.label}
              </a>
            ))}
            <a href="#contact" onClick={close}>
              <span className="mobile-nav-num" aria-hidden="true">
                {String(links.length + 1).padStart(2, "0")}
              </span>
              Contact
            </a>
          </nav>

          <div className="mobile-menu-foot">
            <a className="pill pill-lime" href={RESUME_URL} download onClick={close}>
              Resume <span aria-hidden="true">↓</span>
            </a>
            <p>Analyst at eClerx · New Panvel, Mumbai</p>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
