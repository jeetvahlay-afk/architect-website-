import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { socials, contact } from "../data/websiteData";
import { fkCompany } from "../data/fkStudioData";
import { smoothScrollTo } from "../lib/smoothScroll";

const footerNav = [
  { label: "Home", to: "/" },
  { label: "Construction", to: "/construction" },
  { label: "Architect", to: "/architecture" },
  { label: "Interior", to: "/interior-design" },
  { label: "Projects", to: "/projects" },
  { label: "Blueprints", to: "/", hash: "drawings" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/", hash: "contact" },
];

export default function Footer() {
  const [clicked, setClicked] = useState(false);

  const scrollToTop = () => {
    setClicked(true);
    smoothScrollTo(0, { duration: 1.15 });
    setTimeout(() => {
      setClicked(false);
    }, 1000);
  };

  return (
    <div className="archea-footer-main">
      <div className="archea-footer-grid">
        {/* Column 1: Studio Branding */}
        <div className="archea-fcol archea-fcol-brand">
          <Link to="/" className="archea-fbrand-logo">
            <span className="archea-fbrand-title">FK ARCHITECTS</span>
          </Link>
          <p className="archea-fbrand-desc">
            {fkCompany.legalName} — {fkCompany.tagline}.{" "}
            {fkCompany.collaboration}.
          </p>
        </div>

        {/* Column 2: Navigation */}
        <div className="archea-fcol archea-fcol-nav">
          <span className="archea-fcol-header">STUDIO NAVIGATION</span>
          <nav className="footer-nav" aria-label="Footer Navigation">
            {footerNav.map((n) => (
              <Link
                key={n.label}
                to={n.to}
                hash={n.hash}
                className="archea-fnav-link"
              >
                <span className="archea-fnav-label">{n.label}</span>
                <span className="archea-fnav-arrow" aria-hidden="true">↗</span>
              </Link>
            ))}
          </nav>
        </div>

        {/* Column 3: Studio Desks */}
        <div className="archea-fcol archea-fcol-contact">
          <span className="archea-fcol-header">STUDIO &amp; SITE DESKS</span>
          <div className="archea-fcontact-list">
            <span className="archea-fcontact-meta">
              <strong>Studio Office:</strong> {contact.studioOffice} ({contact.studioTel})
            </span>
            <span className="archea-fcontact-meta">
              <strong>Design Desk:</strong> {contact.designDeskEmail}
            </span>
            <span className="archea-fcontact-meta">
              <strong>Construction Desk:</strong> {contact.buildDeskEmail}
            </span>
            <a
              href={`mailto:${contact.email}`}
              className="archea-fcontact-link"
            >
              {contact.email}
            </a>
          </div>
        </div>

        {/* Column 4: Social / Links */}
        <div className="archea-fcol archea-fcol-socials">
          <span className="archea-fcol-header">CONNECT ({contact.cities.length} CITIES)</span>
          <div className="footer-socials">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="archea-fsocial-chip"
              >
                <span>{s.label.toUpperCase()}</span>
                <span className="archea-fsocial-arrow" aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Sub-Footer Bottom Row */}
      <div className="archea-footer-bottom">
        <a
          className="footer-copy"
          href={contact.websiteHref}
          target="_blank"
          rel="noreferrer"
        >
          © {new Date().getFullYear()} {fkCompany.legalName.toUpperCase()} — EST. {fkCompany.foundedYear}. ALL RIGHTS RESERVED.
        </a>

        <button
          type="button"
          className={`archea-back-to-top ${clicked ? "is-clicked" : ""}`}
          onClick={scrollToTop}
          aria-label="Back to top of page"
        >
          <span className="archea-back-label">BACK TO TOP</span>
          <span className="archea-back-arrow" aria-hidden="true">↑</span>
        </button>
      </div>
    </div>
  );
}
