import { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { ArchitecturalCursor } from './components/ArchitecturalCursor.jsx';
import { ARCHITECTURAL_EASE } from './components/MotionPrimitives.jsx';
import { SiteFooter } from './components/SiteFooter.jsx';
import { SiteHeader } from './components/SiteHeader.jsx';
import { ThemeProvider } from './context/ThemeContext.jsx';
import { HomePage } from './pages/HomePage.jsx';

const ConstructionPage = lazy(() =>
  import('./pages/ConstructionPage.jsx').then((m) => ({ default: m.ConstructionPage })),
);
const ArchitecturePage = lazy(() =>
  import('./pages/ArchitecturePage.jsx').then((m) => ({ default: m.ArchitecturePage })),
);
const InteriorDesignPage = lazy(() =>
  import('./pages/InteriorDesignPage.jsx').then((m) => ({ default: m.InteriorDesignPage })),
);
const ProjectsPage = lazy(() =>
  import('./pages/ProjectsPage.jsx').then((m) => ({ default: m.ProjectsPage })),
);
const ProjectDetailPage = lazy(() =>
  import('./pages/ProjectDetailPage.jsx').then((m) => ({ default: m.ProjectDetailPage })),
);
const AboutPage = lazy(() =>
  import('./pages/AboutPage.jsx').then((m) => ({ default: m.AboutPage })),
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage.jsx').then((m) => ({ default: m.ContactPage })),
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage.jsx').then((m) => ({ default: m.NotFoundPage })),
);

function RouteLoadingFallback() {
  return (
    <div
      className="min-h-[75vh] bg-[#FAF8F4] text-[#524B43] flex items-center justify-center font-mono text-xs uppercase tracking-[0.24em]"
      role="status"
      aria-live="polite"
    >
      Loading Section
    </div>
  );
}

function AnimatedRoutes() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.slice(1);
      const timer = window.setTimeout(() => {
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 120);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname, location.hash]);

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.36, ease: ARCHITECTURAL_EASE }}
      >
        <Suspense fallback={<RouteLoadingFallback />}>
          <Routes location={location}>
            <Route path="/" element={<HomePage />} />

            {/* Construction Subsections */}
            <Route path="/construction" element={<ConstructionPage section="overview" />} />
            <Route path="/construction/3d-assembly" element={<ConstructionPage section="3d-assembly" />} />
            <Route path="/construction/systems" element={<ConstructionPage section="systems" />} />
            <Route path="/construction/materials" element={<ConstructionPage section="materials" />} />
            <Route path="/construction/drawings" element={<ConstructionPage section="drawings" />} />

            {/* Architecture Subsections */}
            <Route path="/architecture" element={<ArchitecturePage section="overview" />} />
            <Route path="/architecture/masterplanning" element={<ArchitecturePage section="masterplanning" />} />
            <Route path="/architecture/spatial-planning" element={<ArchitecturePage section="spatial-planning" />} />
            <Route path="/architecture/typologies" element={<ArchitecturePage section="typologies" />} />
            <Route path="/architecture/drawings" element={<ArchitecturePage section="drawings" />} />

            {/* Interior Design Subsections + Alias */}
            <Route path="/interior-design" element={<InteriorDesignPage section="overview" />} />
            <Route path="/interior-design/spaces" element={<InteriorDesignPage section="spaces" />} />
            <Route path="/interior-design/materials" element={<InteriorDesignPage section="materials" />} />
            <Route path="/interior-design/millwork" element={<InteriorDesignPage section="millwork" />} />
            <Route path="/interior-design/process" element={<InteriorDesignPage section="process" />} />
            <Route path="/interiors" element={<Navigate to="/interior-design" replace />} />
            <Route path="/interiors/*" element={<Navigate to="/interior-design" replace />} />

            {/* Projects Subsections + Case Studies */}
            <Route path="/projects" element={<ProjectsPage section="archive" />} />
            <Route path="/projects/featured" element={<ProjectsPage section="featured" />} />
            <Route path="/projects/categories" element={<ProjectsPage section="categories" />} />
            <Route path="/projects/:slug" element={<ProjectDetailPage />} />

            {/* About Subsections */}
            <Route path="/about" element={<AboutPage section="profile" />} />
            <Route path="/about/philosophy" element={<AboutPage section="philosophy" />} />
            <Route path="/about/governance" element={<AboutPage section="governance" />} />
            <Route path="/about/work" element={<AboutPage section="work" />} />

            {/* Contact Subsections */}
            <Route path="/contact" element={<ContactPage section="desk" />} />
            <Route path="/contact/faq" element={<ContactPage section="faq" />} />

            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <BrowserRouter>
          <ArchitecturalCursor />
          <a
            href="#main-content"
            className="skip-link"
            onClick={() => {
              const mainEl = document.getElementById('main-content');
              mainEl?.focus({ preventScroll: false });
            }}
          >
            Skip to main content
          </a>
          <div className="min-h-screen flex flex-col bg-[#FAF8F4] text-[#231F1B]">
            <SiteHeader />
            <main id="main-content" tabIndex={-1} className="flex-1 overflow-x-clip focus:outline-none">
              <AnimatedRoutes />
            </main>
            <SiteFooter />
          </div>
        </BrowserRouter>
      </MotionConfig>
    </ThemeProvider>
  );
}
