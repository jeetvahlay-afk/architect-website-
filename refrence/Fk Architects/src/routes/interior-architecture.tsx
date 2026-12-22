import { createFileRoute } from "@tanstack/react-router";
import DisciplinePage from "@/components/pages/DisciplinePage";
import { disciplines, disciplineHead } from "@/data/disciplines";

export const Route = createFileRoute("/interior-architecture")({
  head: () => disciplineHead(disciplines[2]),
  component: Page,
});
function Page() {
  return <DisciplinePage discipline={disciplines[2]} />;
}

