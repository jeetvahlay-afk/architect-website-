import { createFileRoute } from "@tanstack/react-router";
import AboutPage from "../components/pages/AboutPage.jsx";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — FK Architects" },
      { name: "description", content: "FK Architects is an integrated practice of architects, interior designers, and civil engineers delivering enduring spaces." },
      { property: "og:title", content: "About — FK Architects" },
      { property: "og:description", content: "Meet the architecture, interior design, and construction studio behind FK Architects." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: "/assets/architecture-residence.jpg" },
      { name: "twitter:image", content: "/assets/architecture-residence.jpg" },
    ],
  }),
  component: AboutPage,
});
