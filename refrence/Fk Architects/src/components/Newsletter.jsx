import { useGlobal } from "../context/GlobalContext";
import { contact } from "../data/websiteData";

export default function Newsletter() {
  const {
    newsletterEmail,
    setNewsletterEmail,
    newsletterStatus,
    setNewsletterStatus,
    submitNewsletter,
  } = useGlobal();

  return (
    <div className="archea-footer-cta">
      <div className="archea-cta-top">
        <div className="archea-availability" title="Studio Availability">
          <span className="archea-pulse-dot" aria-hidden="true" />
          <span className="archea-availability-text">
            Accepting architectural, interior &amp; turnkey construction commissions
          </span>
        </div>
      </div>

      <div className="archea-cta-heading-wrap">
        <h2 className="archea-cta-heading newsletter-title">
          Architecture. Interiors. Construction.
          <br />
          Let&apos;s build something enduring together.
        </h2>
      </div>

      <div className="archea-cta-interactive-row">
        <div className="archea-cta-newsletter-col">
          <span className="archea-cta-col-label">STUDIO DISPATCH</span>
          <form
            className="newsletter-form"
            noValidate
            onSubmit={(e) => {
              e.preventDefault();
              submitNewsletter();
            }}
          >
            <input
              type="email"
              placeholder="you@domain.com"
              value={newsletterEmail}
              onChange={(e) => {
                setNewsletterEmail(e.target.value);
                setNewsletterStatus("idle");
              }}
              aria-label="Email address"
            />
            <button type="submit">
              {newsletterStatus === "success" ? "THANK YOU" : "SUBSCRIBE"}
            </button>
          </form>
          {newsletterStatus === "error" && (
            <p className="form-note dark">Please enter a valid email address.</p>
          )}
          {newsletterStatus === "success" && (
            <p className="form-note success">
              Thank you for subscribing to FK Architects studio updates.
            </p>
          )}
        </div>

        <div className="archea-cta-contact-col">
          <span className="archea-cta-col-label">DIRECT STUDIO DESK</span>
          <div className="archea-cta-contact-info">
            <a href={`mailto:${contact.email}`} className="archea-cta-direct-link">
              {contact.email}
            </a>
            <a
              href={contact.websiteHref}
              target="_blank"
              rel="noreferrer"
              className="archea-cta-direct-phone"
            >
              {contact.website}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
