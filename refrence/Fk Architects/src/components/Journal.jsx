import { Link } from "@tanstack/react-router";
import { articles } from "../data/websiteData";
import Reveal from "./Reveal";

export default function Journal() {
  return (
    <section id="journal" data-section className="journal">
      <div className="journal-head">
        <p className="label">JOURNAL</p>
        <h2>Notes from the studio.</h2>
      </div>
      <div className="journal-grid">
        {articles.map((a, i) => (
          <Reveal key={a.title.join(" ")} delay={i * 80} className="article-wrap"><Link to="/articles/$slug" params={{ slug: a.slug }} className="article">
            <div className="article-media">
              <img src={a.image} alt="" loading="lazy" />
              <span className="corner tr" />
              <span className="corner bl" />
            </div>
            <h3>{a.title[0]}<br />{a.title[1]}</h3>
            <p className="article-author"><span className="rule" />{a.author.toUpperCase()}</p>
          </Link></Reveal>
        ))}
      </div>
    </section>
  );
}
