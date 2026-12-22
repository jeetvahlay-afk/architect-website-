import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ContentStoreProvider } from './context/ContentStoreContext.jsx';
import { SiteShell } from './components/layout/SiteShell.jsx';
import { HomePage } from './pages/HomePage.jsx';
import { ConstructionPage } from './pages/ConstructionPage.jsx';
import { ArchitecturePage } from './pages/ArchitecturePage.jsx';
import { InteriorDesignPage } from './pages/InteriorDesignPage.jsx';
import { ProjectsPage } from './pages/ProjectsPage.jsx';
import { ProjectDetailPage } from './pages/ProjectDetailPage.jsx';
import { AboutPage } from './pages/AboutPage.jsx';
import { AdminPage } from './pages/AdminPage.jsx';
import { PlaceholderSectionPage } from './pages/PlaceholderSectionPage.jsx';

export default function App() {
  return (
    <BrowserRouter>
      <ContentStoreProvider>
        <SiteShell>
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
          <Route path="/admin" element={<AdminPage />} />
          <Route
            path="*"
            element={<PlaceholderSectionPage title="Page Not Found" eyebrow="404" />}
          />
        </Routes>
        </SiteShell>
      </ContentStoreProvider>
    </BrowserRouter>
  );
}
