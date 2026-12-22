import { PageMeta } from '../../components/PageMeta.jsx';
import { MasterplanExperienceSection } from '../../components/architecture/MasterplanExperienceSection.jsx';
import { SpatialPlanningSection } from '../../components/architecture/SpatialPlanningSection.jsx';

export function ArchitectureMasterplanningPage() {
  return (
    <>
      <PageMeta
        title="Masterplanning & Spatial Planning"
        description="Explore the interactive masterplanning study and spatial planning approach."
        path="/architecture/masterplanning"
      />
      <MasterplanExperienceSection />
      <SpatialPlanningSection />
    </>
  );
}
