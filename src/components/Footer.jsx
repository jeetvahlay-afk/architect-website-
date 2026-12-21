import { Link } from 'react-router-dom';
import { siteConfig } from '../data/siteConfig';
import './Footer.css';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          <div>
            <p className="site-footer__title">{siteConfig.brandName}</p>
            <p
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.5rem',
                lineHeight: 1.25,
                margin: '0 0 1rem',
                maxWidth: '24ch',
              }}
            >
              Integrated Construction, Architecture &amp; Interior Design.
            </p>
            <span className="placeholder-tag">Configurable Brand Profile</span>
          </div>

          <div>
            <p className="site-footer__title">Navigation</p>
            <ul className="site-footer__list">
              {siteConfig.navigation.map((item) => (
                <li key={item.path}>
                  <Link to={item.path} className="site-footer__link">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="site-footer__title">Disciplines</p>
            <ul className="site-footer__list">
              <li>
                <Link to="/construction" className="site-footer__link">
                  Construction &amp; Infrastructure
                </Link>
              </li>
              <li>
                <Link to="/architecture" className="site-footer__link">
                  Architectural Planning
                </Link>
              </li>
              <li>
                <Link to="/interior-design" className="site-footer__link">
                  Interior Design
                </Link>
              </li>
              <li>
                <Link to="/projects" className="site-footer__link">
                  Project Portfolio
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="site-footer__title">Enquiries</p>
            <ul className="site-footer__list">
              <li className="site-footer__link">{siteConfig.contact.email}</li>
              <li className="site-footer__link">{siteConfig.contact.phone}</li>
              <li className="site-footer__link">{siteConfig.contact.address}</li>
              <li style={{ marginTop: '0.5rem' }}>
                <Link to="/contact" className="btn btn--outline-light" style={{ minHeight: '38px' }}>
                  Start an Enquiry
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="site-footer__bottom">
          <span>
            &copy; {currentYear} {siteConfig.brandName}. All rights reserved.
          </span>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <Link to="/about" className="site-footer__link">
              Standards &amp; Policy
            </Link>
            <Link to="/contact" className="site-footer__link">
              Consultation Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
