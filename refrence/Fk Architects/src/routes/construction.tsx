import { createFileRoute } from "@tanstack/react-router";
import DisciplinePage from "@/components/pages/DisciplinePage";
import { disciplines, disciplineHead } from "@/data/disciplines";

export const Route = createFileRoute("/construction")({
  head: () => disciplineHead(disciplines[0]),
  component: Page,
});
function Page() { return <DisciplinePage discipline={disciplines[0]} />; }