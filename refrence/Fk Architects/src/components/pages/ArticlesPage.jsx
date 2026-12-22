import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { allArticles, articleFilters } from "../../data/site";
import Reveal from "../Reveal";
import Hero from "../Hero";

export function ArticleCard({ a, square = true }) {
  return (
    <Link to="/articles/$slug" params={{ slug: a.slug }} className="acard">
      <div className={`acard-media ${square ? "" : "is-wide"}`}>
        <img src={a.thumb} alt="" loading="lazy" />
        <p className="acard-tag">{a.category}<span className="dot">•</span>{a.date}</p>
      </div>
      <h3>{a.title}</h3>
    </Link>
  );
}

export default function ArticlesPage() {
  const [filter, setFilter] = useState("All");
  const [q, setQ] = useState("");
  const list = allArticles.filter(
    (a) => (filter === "All" || a.category === filter.toUpperCase()) && a.title.toLowerCase().includes(q.trim().toLowerCase()),
  );
  return (
    <>
      <Hero
        isPageHero
        dayImage="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1920&h=1080&q=85"
        eyebrow="FK ARCHITECTS // STUDIO JOURNAL"
        title="Design & Build Insights."
        description="Perspectives on spatial architecture, interior materiality, and construction engineering from FK Architects."
        bandTitle="JOURNAL"
        bandKicker="ARCHITECTURE • INTERIOR DESIGN • CONSTRUCTION"
        scrollLabel="SCROLL TO READ"
        ctaLabel="VIEW ARTICLES"
        ctaTargetId="articles-list"
      />
      <section id="articles-list" className="page page-articles is-under-hero">
        <div className="page-head">
          <Reveal as="h2" className="page-title">Studio Journal.</Reveal>
          <div className="page-lede-row">
            <Reveal as="p" className="page-lede" delay={100}>Essays and field notes on architectural design, interior craft, and turnkey execution.</Reveal>
            <span className="count">({String(allArticles.length).padStart(2, "0")})</span>
          </div>
        </div>
        <div className="filters with-search">
          <div>
            {articleFilters.map((f) => (
              <button key={f} className={f === filter ? "is-active" : ""} onClick={() => setFilter(f)}>{f.toUpperCase()}</button>
            ))}
          </div>
          <label className="search">
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6" /><path d="M20 20l-4.5-4.5" /></svg>
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search..." aria-label="Search articles" />
          </label>
        </div>
        <div className="pgrid">
          {list.map((a) => <ArticleCard key={a.slug} a={a} />)}
        </div>
        {list.length === 0 && <p className="page-lede">No articles match your search.</p>}
      </section>
    </>
  );
}
