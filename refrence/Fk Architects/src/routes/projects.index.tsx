import { createFileRoute } from "@tanstack/react-router";
import ProjectsPage from "../components/pages/ProjectsPage.jsx";

export const Route = createFileRoute("/projects/")({
  head: () => ({
    meta: [
      { title: "Projects — FK Architects" },
      { name: "description", content: "Selected architectural commissions, luxury interiors, and turnkey construction projects by FK Architects." },
      { property: "og:title", content: "Projects — FK Architects" },
      { property: "og:description", content: "Architecture, interior design, and construction portfolio by FK Architects." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProjectsPage,
});
