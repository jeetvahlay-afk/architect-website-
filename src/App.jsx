import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes, Link } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';

const ConstructionPage = lazy(() =>
  import('./pages/ConstructionPage').then((m) => ({ default: m.ConstructionPage }))
);
const ArchitecturePage = lazy(() =>
  import('./pages/ArchitecturePage').then((m) => ({ default: m.ArchitecturePage }))
);
const InteriorDesignPage = lazy(() =>
  import('./pages/InteriorDesignPage').then((m) => ({ default: m.InteriorDesignPage }))
);
const ProjectsPage = lazy(() =>
  import('./pages/ProjectsPage').then((m) => ({ default: m.ProjectsPage }))
);
const ProjectDetailPage = lazy(() =>
  import('./pages/ProjectDetailPage').then((m) => ({ default: m.ProjectDetailPage }))
);
const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);

function RouteLoading() {
  return (
    <div className="page-hero" style={{ minHeight: '60vh' }}>
      <div className="container">
        <p style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)' }}>
          LOADING VIEW...
        </p>
      </div>
    </div>
  );
}

function NotFoundPage() {
  return (
    <section className="page-hero" style={{ minHeight: '65vh' }}>
      <div className="container">
        <span className="eyebrow">404</span>
        <h1 className="display-title" style={{ fontSize: 'var(--text-3xl)' }}>
          Page Not Found
        </h1>
        <p className="lead-text" style={{ margin: '1rem 0 2rem' }}>
          The requested route does not exist.
        </p>
        <Link to="/" className="btn btn--outline-light">
          Return Home
        </Link>
      </div>
    </section>
  );
}

export function AppRoutes() {
  return (
    <Layout>
      <Suspense fallback={<RouteLoading />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/construction" element={<ConstructionPage />} />
          <Route path="/architecture" element={<ArchitecturePage />} />
          <Route path="/interior-design" element={<InteriorDesignPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/projects/:slug" element={<ProjectDetailPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </Layout>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </MotionConfig>
  );
}
