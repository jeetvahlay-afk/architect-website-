import { useLocation } from 'react-router-dom';
import { StudioProvider } from '../../context/StudioContext.jsx';
import { useSmoothScroll } from '../../hooks/useSmoothScroll.js';
import { ArcheaLoader } from '../ui/ArcheaLoader.jsx';
import { ArchitectCursor } from '../ui/ArchitectCursor.jsx';
import { SiteHeader } from './SiteHeader.jsx';
import { SiteFooter } from './SiteFooter.jsx';

function PublicShell({ children }) {
  useSmoothScroll();

  return (
    <>
      <ArcheaLoader />
      <div className="korda">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <ArchitectCursor />
        <SiteHeader />
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>
        <SiteFooter />
      </div>
    </>
  );
}

/**
 * Root application chrome; renders standalone Admin Panel on /admin without
 * public navbar, preloader, footer, or custom CAD cursor.
 */
export function SiteShell({ children }) {
  const { pathname } = useLocation();
  const isAdmin = pathname.startsWith('/admin');

  return (
    <StudioProvider>
      {isAdmin ? (
        <div className="korda ap-root">
          <main>{children}</main>
        </div>
      ) : (
        <PublicShell>{children}</PublicShell>
      )}
    </StudioProvider>
  );
}
