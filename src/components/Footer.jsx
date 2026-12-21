import { Link } from 'react-router-dom';
import { siteConfig } from '../data/siteConfig';
import './Footer.css';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const { email, phone, address, availabilityNote } = siteConfig.contact;

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          <div>
            <p className="site-footer__title">{siteConfig.brandName}</p>
            <p
              style={{
                fontFamily: 'var(--font-editorial)',
                fontSize: '1.45rem',
                lineHeight: 1.3,
                margin: '0 0 1rem',
                maxWidth: '26ch',
              }}
            >
              Integrated Construction, Architecture &amp; Interior Spatial Design.
            </p>
            <p className="site-footer__info">
              Construction-led engineering practice delivering residential, commercial, and
              industrial builds.
            </p>
          </div>

          <div>
            <p className="site-footer__title">Directory</p>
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
                  Construction &amp; Structural Execution
                </Link>
              </li>
              <li>
                <Link to="/architecture" className="site-footer__link">
                  Architecture &amp; Planning
                </Link>
              </li>
              <li>
                <Link to="/interior-design" className="site-footer__link">
                  Interior Design &amp; Fit-Out
                </Link>
              </li>
              <li>
                <Link to="/projects" className="site-footer__link">
                  Demonstration Studies
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="site-footer__title">Studio Enquiries</p>
            <ul className="site-footer__list">
              {email ? (
                <li>
                  <a href={`mailto:${email}`} className="site-footer__link">
                    {email}
                  </a>
                </li>
              ) : null}
              {phone ? (
                <li>
                  <a href={`tel:${phone.replace(/\s+/g, '')}`} className="site-footer__link">
                    {phone}
                  </a>
                </li>
              ) : null}
              {address ? <li className="site-footer__info">{address}</li> : null}
              {!email && !phone && !address && (
                <li className="site-footer__info">{availabilityNote}</li>
              )}
              <li style={{ marginTop: '0.5rem' }}>
                <Link to="/contact" className="btn btn--outline-light" style={{ minHeight: '40px' }}>
                  Open Enquiry Form
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="site-footer__bottom">
          <span>
            &copy; {currentYear} {siteConfig.brandName}.
          </span>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <Link to="/about" className="site-footer__link">
              Practice Standards
            </Link>
            <Link to="/contact" className="site-footer__link">
              Project Consultation
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
