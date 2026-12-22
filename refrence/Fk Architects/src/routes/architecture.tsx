import { createFileRoute } from "@tanstack/react-router";
import DisciplinePage from "@/components/pages/DisciplinePage";
import { disciplines, disciplineHead } from "@/data/disciplines";

export const Route = createFileRoute("/architecture")({
  head: () => disciplineHead(disciplines[1]),
  component: Page,
});
function Page() { return <DisciplinePage discipline={disciplines[1]} />; }