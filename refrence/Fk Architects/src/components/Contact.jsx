import { useGlobal } from "../context/GlobalContext";
import { contact } from "../data/websiteData";

export default function Contact() {
  const { contactForm: f, contactStatus, updateContactField, submitContact } = useGlobal();
  const onSubmit = (e) => {
    e.preventDefault();
    submitContact();
  };

  return (
    <section id="contact" data-section className="contact">
      <div className="contact-left">
        <svg className="contact-arrow" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M5 3v12h14M15 11l4 4-4 4" />
        </svg>

        <div className="contact-card">
          <span className="contact-label">STUDIO OFFICE // TEL {contact.studioTel}</span>
          <span className="contact-value contact-address">{contact.studioOffice}</span>
        </div>

        <img
          className="contact-img"
          src={contact.emailImage}
          alt="FK Architects contemporary limestone and timber villa architecture"
          loading="lazy"
        />

        <div className="contact-card">
          <span className="contact-label">{contact.designDeskTitle.toUpperCase()}</span>
          <span className="contact-value contact-address">
            {contact.designDeskDetail} ({contact.designDeskEmail})
          </span>
        </div>

        <div className="contact-card">
          <span className="contact-label">{contact.buildDeskTitle.toUpperCase()}</span>
          <span className="contact-value contact-address">
            {contact.buildDeskDetail} ({contact.buildDeskEmail})
          </span>
        </div>

        <a
          className="contact-card"
          href={contact.websiteHref}
          target="_blank"
          rel="noreferrer"
        >
          <span className="contact-label">DIRECT STUDIO DESK // NEW COMMISSIONS</span>
          <span className="contact-value">
            {contact.website} &nbsp;//&nbsp; {contact.email}
          </span>
        </a>

        <img
          className="contact-img"
          src={contact.phoneImage}
          alt="FK Architects concrete and timber structural construction craft"
          loading="lazy"
        />
      </div>

      <div className="contact-right">
        <p className="label">
          START A COMMISSION // ARCHITECTURE · INTERIORS · CONSTRUCTION
        </p>
        <h2>Discuss your next project or turnkey build.</h2>
        <form className="contact-form" onSubmit={onSubmit} noValidate>
          <div className="contact-row-2">
            <label>
              <span>YOUR NAME *</span>
              <input
                value={f.name}
                onChange={(e) => updateContactField("name", e.target.value)}
                placeholder="Your full name"
              />
            </label>
            <label>
              <span>COMPANY / FAMILY NAME</span>
              <input
                value={f.company}
                onChange={(e) => updateContactField("company", e.target.value)}
                placeholder="Private client or company"
              />
            </label>
          </div>

          <div className="contact-row-2">
            <label>
              <span>EMAIL *</span>
              <input
                type="email"
                value={f.email}
                onChange={(e) => updateContactField("email", e.target.value)}
                placeholder="you@domain.com"
              />
            </label>
            <label>
              <span>PHONE / WHATSAPP</span>
              <input
                type="tel"
                value={f.phone}
                onChange={(e) => updateContactField("phone", e.target.value)}
                placeholder="+91 98XXX XXXXX"
              />
            </label>
          </div>

          <div className="contact-row-2">
            <label className="select-wrap">
              <span>SERVICE DISCIPLINE / REFERENCE</span>
              <select
                value={f.system}
                onChange={(e) => updateContactField("system", e.target.value)}
                className={f.system ? "" : "is-empty"}
              >
                <option value="">Select Discipline or Scope…</option>
                {contact.systems.map((sys) => (
                  <option key={sys} value={sys}>
                    {sys}
                  </option>
                ))}
              </select>
            </label>

            <label className="select-wrap">
              <span>PROJECT SECTOR</span>
              <select
                value={f.application}
                onChange={(e) => updateContactField("application", e.target.value)}
                className={f.application ? "" : "is-empty"}
              >
                <option value="">Select Project Type…</option>
                {contact.applications.map((app) => (
                  <option key={app} value={app}>
                    {app}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label>
            <span>SITE LOCATION &amp; APPROX. AREA (SQ. FT. / SQ. M.)</span>
            <input
              value={f.area}
              onChange={(e) => updateContactField("area", e.target.value)}
              placeholder="e.g. Ahmedabad · 5,500 sq. ft. — G+1 Villa (Design & Turnkey Build)"
            />
          </label>

          <label>
            <span>PROJECT BRIEF / TIMELINE *</span>
            <textarea
              rows={4}
              value={f.message}
              onChange={(e) => updateContactField("message", e.target.value)}
              placeholder="Tell us about your plot or space, desired scope (Architecture, Interior Design, Construction), and target timeline"
            />
          </label>

          <button type="submit" className="submit" disabled={contactStatus === "sending"}>
            {contactStatus === "sending"
              ? "SENDING ENQUIRY…"
              : contactStatus === "success"
                ? "ENQUIRY RECEIVED — THANK YOU"
                : "BOOK A CONSULTATION"}
          </button>

          {contactStatus === "error" && (
            <p className="form-note">
              Please fill in your name, a valid email address, and your project brief.
            </p>
          )}
          {contactStatus === "success" && (
            <p className="form-note success">
              Thank you. Our architecture and engineering principals will reach out shortly.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
