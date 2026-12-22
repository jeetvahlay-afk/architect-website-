import { createFileRoute } from "@tanstack/react-router";
import ProjectDetail from "../components/pages/ProjectDetail.jsx";
import { fkProjects } from "../data/fkStudioData";

const titleFromSlug = (s: string) => s.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");

export const Route = createFileRoute("/projects/$slug")({
  head: ({ params }) => ({
    meta: [
      { title: `${titleFromSlug(params.slug)} — FK Architects` },
      { name: "description", content: `Project by FK Architects: ${titleFromSlug(params.slug)}.` },
      { property: "og:title", content: `${titleFromSlug(params.slug)} — FK Architects` },
      { property: "og:description", content: `Project by FK Architects: ${titleFromSlug(params.slug)}.` },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
      ...(() => {
        const project = fkProjects.find((item) => item.slug === params.slug);
        if (!project?.image) return [];
        return [{ property: "og:image", content: project.image }, { name: "twitter:image", content: project.image }];
      })(),
    ],
  }),
  component: Page,
});

function Page() {
  const { slug } = Route.useParams();
  return <ProjectDetail key={slug} slug={slug} />;
}
