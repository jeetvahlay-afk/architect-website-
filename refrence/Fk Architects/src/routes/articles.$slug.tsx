import { createFileRoute } from "@tanstack/react-router";
import ArticleDetail from "../components/pages/ArticleDetail.jsx";
import { fkArticles } from "../data/fkStudioData";

const titleFromSlug = (s: string) => s.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");

export const Route = createFileRoute("/articles/$slug")({
  head: ({ params }) => ({
    meta: [
      { title: `${titleFromSlug(params.slug)} — FK Architects` },
      { name: "description", content: `Article by FK Architects: ${titleFromSlug(params.slug)}.` },
      { property: "og:title", content: `${titleFromSlug(params.slug)} — FK Architects` },
      { property: "og:description", content: `Article by FK Architects: ${titleFromSlug(params.slug)}.` },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
      ...(() => {
        const article = fkArticles.find((item) => item.slug === params.slug);
        if (!article?.image) return [];
        return [{ property: "og:image", content: article.image }, { name: "twitter:image", content: article.image }];
      })(),
    ],
  }),
  component: Page,
});

function Page() {
  const { slug } = Route.useParams();
  return <ArticleDetail key={slug} slug={slug} />;
}
