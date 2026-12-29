import { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ContentStoreProvider } from './context/ContentStoreContext.jsx';
import { SiteShell } from './components/layout/SiteShell.jsx';
import { HomePage } from './pages/HomePage.jsx';
import { ROUTE_LOADERS, prefetchPrimaryRoutesIdle } from './lib/routePreload.js';

const lazyNamed = (loader, name) =>
  lazy(() => loader().then((mod) => ({ default: mod[name] })));

const ConstructionPage = lazyNamed(ROUTE_LOADERS['/construction'], 'ConstructionPage');
const ArchitecturePage = lazyNamed(ROUTE_LOADERS['/architecture'], 'ArchitecturePage');
const InteriorDesignPage = lazyNamed(ROUTE_LOADERS['/interior-design'], 'InteriorDesignPage');
const ProjectsPage = lazyNamed(ROUTE_LOADERS['/projects'], 'ProjectsPage');
const ProjectDetailPage = lazyNamed(ROUTE_LOADERS['/project-detail'], 'ProjectDetailPage');
const AboutPage = lazyNamed(ROUTE_LOADERS['/about'], 'AboutPage');
const FaqPage = lazyNamed(ROUTE_LOADERS['/faq'], 'FaqPage');
const ContactPage = lazyNamed(ROUTE_LOADERS['/contact'], 'ContactPage');
const AdminPage = lazyNamed(ROUTE_LOADERS['/admin'], 'AdminPage');
const PlaceholderSectionPage = lazyNamed(
  ROUTE_LOADERS['/placeholder'],
  'PlaceholderSectionPage'
);

function RouteFallback() {
  return <div className="route-fallback" aria-busy="true" />;
}

export default function App() {
  useEffect(() => prefetchPrimaryRoutesIdle(), []);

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
