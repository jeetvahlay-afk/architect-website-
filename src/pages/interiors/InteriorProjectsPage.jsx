import { PageMeta } from '../../components/PageMeta.jsx';
import { InteriorDevelopmentSection } from '../../components/interiors/InteriorDevelopmentSection.jsx';
import { InteriorProjectsSection } from '../../components/interiors/InteriorProjectsSection.jsx';

export function InteriorProjectsPage() {
  return (
    <>
      <PageMeta
        title="Interior Development & Projects"
        description="Explore interior design development and selected interior architecture projects."
        path="/interior-design/projects"
      />
      <InteriorDevelopmentSection />
      <InteriorProjectsSection />
    </>
  );
}
