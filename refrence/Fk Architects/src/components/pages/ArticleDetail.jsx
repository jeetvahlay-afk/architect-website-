import { Link } from "@tanstack/react-router";
import { allArticles, getArticle } from "../../data/site";
import { ArticleCard } from "./ArticlesPage";
import Hero from "../Hero";

export default function ArticleDetail({ slug }) {
  const a = getArticle(slug);
  if (!a) {
    return (
      <section className="page missing">
        <h1 className="page-title">Article not found.</h1>
        <Link to="/articles" className="text-link">← ALL ARTICLES</Link>
      </section>
    );
  }
  const more = allArticles.filter((x) => x.slug !== a.slug).slice(0, 3);

  return (
    <>
      <Hero
        key={a.slug}
        isPageHero
        dayImage={a.image || "/assets/studio-interior.png"}
        eyebrow={`FK ARCHITECTS // ${a.category} • ${a.readTime}`}
        title={a.title}
        description={a.subtitle}
        bandTitle={a.category}
        bandKicker={`${a.author.toUpperCase()} — ${a.role.toUpperCase()}`}
        scrollLabel="SCROLL TO READ"
        ctaLabel="READ ARTICLE"
        ctaTargetId="article-content"
      />

      <section id="article-content" className="ad-body">
        <aside className="ad-aside">
          <Link to="/articles" className="text-link" style={{ display: "inline-block", marginBottom: 20 }}>
            ← ALL ARTICLES
          </Link>
          <div className="ad-author">
            <img src={a.avatar} alt={a.author} />
            <div><p>{a.author}</p><p className="muted">{a.role}</p></div>
          </div>
          <div className="ad-cta">
            <p className="ad-cta-title">Have a project in mind?</p>
            <p className="muted">Speak with FK Architects for design, interior, or turnkey build consultations.</p>
            <Link to="/" hash="contact" className="ad-cta-btn">CONTACT US</Link>
          </div>
        </aside>
        <div className="ad-content">
          {a.sections.map((s) => (
            <div key={s.heading}>
              <h2>{s.heading}</h2>
              {s.paragraphs.map((t) => <p key={t.slice(0, 24)}>{t}</p>)}
            </div>
          ))}
        </div>
      </section>

      <section className="more">
        <h2 className="more-title">More insights to explore.</h2>
        <div className="pgrid">
          {more.map((m) => <ArticleCard key={m.slug} a={m} square={false} />)}
        </div>
      </section>
    </>
  );
}
