import { StudioProvider } from '../../context/StudioContext.jsx';
import { useSmoothScroll } from '../../hooks/useSmoothScroll.js';
import { ArcheaLoader } from '../ui/ArcheaLoader.jsx';
import { ArchitectCursor } from '../ui/ArchitectCursor.jsx';
import { SiteHeader } from './SiteHeader.jsx';
import { SiteFooter } from './SiteFooter.jsx';

function ShellInner({ children }) {
  useSmoothScroll();

  return (
    <>
      <ArcheaLoader />
      <div className="korda">
        <ArchitectCursor />
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </div>
    </>
  );
}

/**
 * Root application chrome wrapping preloader, cursor, liquid navbar, routes, and footer.
 */
export function SiteShell({ children }) {
  return (
    <StudioProvider>
      <ShellInner>{children}</ShellInner>
    </StudioProvider>
  );
}
