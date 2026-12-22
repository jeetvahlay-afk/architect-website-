import { Reveal } from '../ui/Reveal.jsx';

/**
 * Two-column architectural photography pair for construction and material studies.
 */
export function DivisionEditorialPair({ items }) {
  return (
    <div className="div-editorial-pair">
      {items.map((item, idx) => (
        <Reveal key={item.title} delay={idx * 0.08}>
          <article className="div-editorial-card">
            <div className="div-editorial-img">
              <img src={item.image} alt={item.alt} loading="lazy" />
            </div>
            <div className="div-editorial-caption">
              <h3>{item.title}</h3>
              <p>{item.tag}</p>
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  );
}
