import { createFileRoute } from "@tanstack/react-router";
// Thin framework adapter: the whole site lives in src/App.jsx.
import App from "../App.jsx";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "FK Architects — Architecture · Interior Design · Construction" },
      {
        name: "description",
        content:
          "FK Architects — Integrated architecture, bespoke interior design, and turnkey civil construction studio.",
      },
      { property: "og:title", content: "FK Architects — Architecture · Interior Design · Construction" },
      {
        property: "og:description",
        content: "Integrated architecture, interior design, and turnkey construction studio.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: "/assets/architecture-residence.jpg" },
      { name: "twitter:image", content: "/assets/architecture-residence.jpg" },
    ],
  }),
  component: App,
});
