import { Suspense, lazy } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ContentStoreProvider } from './context/ContentStoreContext.jsx';
import { SiteShell } from './components/layout/SiteShell.jsx';
import { HomePage } from './pages/HomePage.jsx';

const lazyNamed = (loader, name) =>
  lazy(() => loader().then((mod) => ({ default: mod[name] })));

const ConstructionPage = lazyNamed(
  () => import('./pages/ConstructionPage.jsx'),
  'ConstructionPage'
);
const ArchitecturePage = lazyNamed(
  () => import('./pages/ArchitecturePage.jsx'),
  'ArchitecturePage'
);
const InteriorDesignPage = lazyNamed(
  () => import('./pages/InteriorDesignPage.jsx'),
  'InteriorDesignPage'
);
const ProjectsPage = lazyNamed(() => import('./pages/ProjectsPage.jsx'), 'ProjectsPage');
const ProjectDetailPage = lazyNamed(
  () => import('./pages/ProjectDetailPage.jsx'),
  'ProjectDetailPage'
);
const AboutPage = lazyNamed(() => import('./pages/AboutPage.jsx'), 'AboutPage');
const FaqPage = lazyNamed(() => import('./pages/FaqPage.jsx'), 'FaqPage');
const ContactPage = lazyNamed(() => import('./pages/ContactPage.jsx'), 'ContactPage');
const AdminPage = lazyNamed(() => import('./pages/AdminPage.jsx'), 'AdminPage');
const PlaceholderSectionPage = lazyNamed(
  () => import('./pages/PlaceholderSectionPage.jsx'),
  'PlaceholderSectionPage'
);

function RouteFallback() {
  return <div className="route-fallback" aria-busy="true" />;
}

export default function App() {
  return (
    <BrowserRouter>
      <ContentStoreProvider>
        <SiteShell>
          <Suspense fallback={<RouteFallback />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/construction" element={<ConstructionPage />} />
              <Route path="/architecture" element={<ArchitecturePage />} />
              <Route path="/architect" element={<ArchitecturePage />} />
              <Route path="/interior-design" element={<InteriorDesignPage />} />
              <Route path="/interior-architecture" element={<InteriorDesignPage />} />
              <Route path="/interior" element={<InteriorDesignPage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/projects/:slug" element={<ProjectDetailPage />} />
              <Route path="/studies/:division/:slug" element={<ProjectDetailPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/faq" element={<FaqPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/admin" element={<AdminPage />} />
              <Route path="/admin/*" element={<AdminPage />} />
              <Route
                path="*"
                element={<PlaceholderSectionPage title="Page Not Found" eyebrow="404" />}
              />
            </Routes>
          </Suspense>
        </SiteShell>
      </ContentStoreProvider>
    </BrowserRouter>
  );
}
