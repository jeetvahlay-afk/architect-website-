import { PageMeta } from '../../components/PageMeta.jsx';
import { ArchitecturalDrawingLibrary } from '../../components/architecture/ArchitecturalDrawingLibrary.jsx';
import { ArchitectureProjectsSection } from '../../components/architecture/ArchitectureProjectsSection.jsx';

export function ArchitectureDocumentationPage() {
  return (
    <>
      <PageMeta
        title="Drawings & Projects"
        description="Browse architectural drawing studies and selected architecture projects."
        path="/architecture/documentation"
      />
      <ArchitecturalDrawingLibrary />
      <ArchitectureProjectsSection />
    </>
  );
}
