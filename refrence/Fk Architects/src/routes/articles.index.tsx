import { createFileRoute } from "@tanstack/react-router";
import ArticlesPage from "../components/pages/ArticlesPage.jsx";

export const Route = createFileRoute("/articles/")({
  head: () => ({
    meta: [
      { title: "Studio Journal — FK Architects" },
      { name: "description", content: "Perspectives on architecture, interior design, and construction craft from FK Architects." },
      { property: "og:title", content: "Studio Journal — FK Architects" },
      { property: "og:description", content: "Notes on architecture, interiors, and construction from FK Architects." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ArticlesPage,
});
