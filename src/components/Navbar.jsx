import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import './Navbar.css';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const isHeroRoute = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const isTransparent = isHeroRoute && !scrolled && !mobileOpen;

  return (
    <header
      className={`site-header ${isTransparent ? 'site-header--transparent' : 'site-header--solid'}`}
    >
      <div className="container site-header__inner">
        <Link to="/" className="brand-mark" aria-label={`${siteConfig.brandName} Home`}>
          <span className="brand-mark__box" aria-hidden="true">
            RK
          </span>
          <span>{siteConfig.brandName}</span>
        </Link>

        <nav className="primary-nav" aria-label="Primary Navigation">
          <ul className="primary-nav__list">
            {siteConfig.navigation.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  end={item.path === '/'}
                  className={({ isActive }) =>
                    `primary-nav__link ${isActive ? 'primary-nav__link--active' : ''}`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <Link
            to="/contact?category=Consultation"
            className={`btn header-cta ${isTransparent ? 'btn--outline-light' : 'btn--primary'}`}
          >
            Get a Consultation
          </Link>
        </nav>

        <button
          type="button"
          className="mobile-menu-toggle"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation-drawer"
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {mobileOpen && (
        <div id="mobile-navigation-drawer" className="mobile-drawer" role="dialog" aria-label="Mobile Navigation">
          <ul className="mobile-drawer__list">
            {siteConfig.navigation.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  end={item.path === '/'}
                  className={({ isActive }) =>
                    `mobile-drawer__link ${isActive ? 'mobile-drawer__link--active' : ''}`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <div style={{ paddingTop: '2rem' }}>
            <Link to="/contact?category=Consultation" className="btn btn--accent" style={{ width: '100%' }}>
              Get a Consultation
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
