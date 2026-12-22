import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { disciplines } from "@/data/disciplines";

export default function DisciplineCards() {
  return (
    <section className="discipline-cards-section" aria-label="Our disciplines">
      <div className="discipline-cards-grid">
        {disciplines.map((discipline) => (
          <Link
            key={discipline.slug}
            to={discipline.to}
            className="discipline-card"
            aria-label={`Explore ${discipline.title}`}
          >
            <img src={discipline.image} alt={discipline.alt} width={1536} height={1024} loading="lazy" />
            <span className="discipline-card-number" aria-hidden="true">{discipline.number} /</span>
            <div className="discipline-card-content">
              <h2>{discipline.title}</h2>
              <p>{discipline.description}</p>
              <Button asChild variant="studio" className="discipline-card-cta">
                <span>Explore More <ArrowUpRight aria-hidden="true" /></span>
              </Button>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}