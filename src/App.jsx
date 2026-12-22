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
const ConstructionStructurePage = lazy(() =>
  import('./pages/construction/ConstructionStructurePage.jsx').then((m) => ({
    default: m.ConstructionStructurePage,
  })),
);
const ConstructionMaterialsPage = lazy(() =>
  import('./pages/construction/ConstructionMaterialsPage.jsx').then((m) => ({
    default: m.ConstructionMaterialsPage,
  })),
);
const ConstructionProjectsPage = lazy(() =>
  import('./pages/construction/ConstructionProjectsPage.jsx').then((m) => ({
    default: m.ConstructionProjectsPage,
  })),
);
const ArchitecturePage = lazy(() =>
  import('./pages/ArchitecturePage.jsx').then((m) => ({ default: m.ArchitecturePage })),
);
const ArchitectureMasterplanningPage = lazy(() =>
  import('./pages/architecture/ArchitectureMasterplanningPage.jsx').then((m) => ({
    default: m.ArchitectureMasterplanningPage,
  })),
);
const ArchitectureDesignPage = lazy(() =>
  import('./pages/architecture/ArchitectureDesignPage.jsx').then((m) => ({
    default: m.ArchitectureDesignPage,
  })),
);
const ArchitectureDocumentationPage = lazy(() =>
  import('./pages/architecture/ArchitectureDocumentationPage.jsx').then((m) => ({
    default: m.ArchitectureDocumentationPage,
  })),
);
const InteriorDesignPage = lazy(() =>
  import('./pages/InteriorDesignPage.jsx').then((m) => ({ default: m.InteriorDesignPage })),
);
const InteriorSpacesPage = lazy(() =>
  import('./pages/interiors/InteriorSpacesPage.jsx').then((m) => ({
    default: m.InteriorSpacesPage,
  })),
);
const InteriorCraftPage = lazy(() =>
  import('./pages/interiors/InteriorCraftPage.jsx').then((m) => ({
    default: m.InteriorCraftPage,
  })),
);
const InteriorProjectsPage = lazy(() =>
  import('./pages/interiors/InteriorProjectsPage.jsx').then((m) => ({
    default: m.InteriorProjectsPage,
  })),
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
            <Route path="/construction" element={<ConstructionPage />} />
            <Route path="/construction/structure" element={<ConstructionStructurePage />} />
            <Route path="/construction/materials" element={<ConstructionMaterialsPage />} />
            <Route path="/construction/projects" element={<ConstructionProjectsPage />} />
            <Route path="/architecture" element={<ArchitecturePage />} />
            <Route path="/architecture/masterplanning" element={<ArchitectureMasterplanningPage />} />
            <Route path="/architecture/design" element={<ArchitectureDesignPage />} />
            <Route path="/architecture/documentation" element={<ArchitectureDocumentationPage />} />
            <Route path="/interior-design" element={<InteriorDesignPage />} />
            <Route path="/interior-design/spaces" element={<InteriorSpacesPage />} />
            <Route path="/interior-design/craft" element={<InteriorCraftPage />} />
            <Route path="/interior-design/projects" element={<InteriorProjectsPage />} />
            <Route path="/interiors" element={<Navigate to="/interior-design" replace />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/projects/:slug" element={<ProjectDetailPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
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
