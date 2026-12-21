import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { siteConfig } from '../data/siteConfig';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  phone: '',
  category: 'Consultation',
  location: '',
  budget: '',
  requirements: '',
  message: '',
  website: '',
};

export function ContactPage() {
  useDocumentMeta({
    title: `Contact & Enquiries | ${siteConfig.brandName}`,
    description:
      'Submit a construction, architecture, interior design, or consultation enquiry to RK Architect.',
    canonicalPath: '/contact',
  });

  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'Consultation';

  const [form, setForm] = useState({ ...INITIAL_FORM, category: initialCategory });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ state: 'idle', message: '' });

  const validate = () => {
    const nextErrors = {};
    if (!form.fullName.trim()) nextErrors.fullName = 'Full name is required.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (!form.phone.trim()) nextErrors.phone = 'Contact phone number is required.';
    if (!form.requirements.trim()) {
      nextErrors.requirements = 'Please summarize your project requirements.';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.website) {
      return;
    }

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({ state: 'error', message: 'Please correct the highlighted fields.' });
      return;
    }

    const endpoint = import.meta.env.VITE_ENQUIRY_ENDPOINT;
    if (!endpoint) {
      setStatus({
        state: 'unconfigured',
        message:
          'Validation passed. No submission backend is configured yet (set VITE_ENQUIRY_ENDPOINT in .env to enable live delivery).',
      });
      return;
    }

    setStatus({ state: 'loading', message: 'Submitting enquiry...' });
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: form.fullName.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          category: form.category,
          location: form.location.trim(),
          budget: form.budget.trim(),
          requirements: form.requirements.trim(),
          message: form.message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error(`Server responded with ${response.status}`);
      }

      setForm(INITIAL_FORM);
      setStatus({
        state: 'success',
        message: 'Enquiry received. Our team will review your project brief.',
      });
    } catch (err) {
      setStatus({
        state: 'error',
        message: `Submission failed: ${err.message}. Please try again later.`,
      });
    }
  };

  const inputStyle = {
    width: '100%',
    minHeight: '46px',
    padding: '0.7rem 0.85rem',
    border: '1px solid var(--color-hairline-strong)',
    background: 'var(--color-surface)',
    fontSize: 'var(--text-base)',
  };

  const { email, phone, address, availabilityNote } = siteConfig.contact;

  return (
    <>
      <section className="band band--surface" style={{ paddingTop: 'calc(var(--nav-height) + 3.5rem)' }}>
        <div className="container">
          <span className="spec-label">Project Brief Intake</span>
          <h1 className="display-title" style={{ fontSize: 'var(--text-hero)' }}>
            Start a Conversation
          </h1>
          <p className="lead-text" style={{ marginTop: '1.25rem', marginBottom: 0 }}>
            Submit project details for civil construction, architectural planning, or interior
            design consultations.
          </p>
        </div>
      </section>

      <section className="band">
        <div className="container editorial-split">
          <form onSubmit={handleSubmit} noValidate aria-label="Project Enquiry Form">
            <input
              type="text"
              name="website"
              value={form.website}
              onChange={handleChange}
              tabIndex={-1}
              autoComplete="off"
              className="sr-only"
              aria-hidden="true"
            />

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                gap: '1.25rem',
                marginBottom: '1.25rem',
              }}
            >
              <div>
                <label
                  htmlFor="fullName"
                  style={{ display: 'block', fontSize: 'var(--text-sm)', fontWeight: 500, marginBottom: '0.4rem' }}
                >
                  Full Name *
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  value={form.fullName}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={errors.fullName ? 'err-fullName' : undefined}
                  style={inputStyle}
                  required
                />
                {errors.fullName && (
                  <p id="err-fullName" style={{ color: 'var(--color-status-error)', fontSize: 'var(--text-xs)', margin: '0.35rem 0 0' }}>
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="email"
                  style={{ display: 'block', fontSize: 'var(--text-sm)', fontWeight: 500, marginBottom: '0.4rem' }}
                >
                  Email Address *
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'err-email' : undefined}
                  style={inputStyle}
                  required
                />
                {errors.email && (
                  <p id="err-email" style={{ color: 'var(--color-status-error)', fontSize: 'var(--text-xs)', margin: '0.35rem 0 0' }}>
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                gap: '1.25rem',
                marginBottom: '1.25rem',
              }}
            >
              <div>
                <label
                  htmlFor="phone"
                  style={{ display: 'block', fontSize: 'var(--text-sm)', fontWeight: 500, marginBottom: '0.4rem' }}
                >
                  Phone Number *
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'err-phone' : undefined}
                  style={inputStyle}
                  required
                />
                {errors.phone && (
                  <p id="err-phone" style={{ color: 'var(--color-status-error)', fontSize: 'var(--text-xs)', margin: '0.35rem 0 0' }}>
                    {errors.phone}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="category"
                  style={{ display: 'block', fontSize: 'var(--text-sm)', fontWeight: 500, marginBottom: '0.4rem' }}
                >
                  Project Category
                </label>
                <select id="category" name="category" value={form.category} onChange={handleChange} style={inputStyle}>
                  <option value="Consultation">Consultation</option>
                  <option value="Construction">Construction</option>
                  <option value="Architecture">Architecture</option>
                  <option value="Interior Design">Interior Design</option>
                  <option value="General">General Enquiry</option>
                </select>
              </div>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                gap: '1.25rem',
                marginBottom: '1.25rem',
              }}
            >
              <div>
                <label
                  htmlFor="location"
                  style={{ display: 'block', fontSize: 'var(--text-sm)', fontWeight: 500, marginBottom: '0.4rem' }}
                >
                  Project Location
                </label>
                <input id="location" name="location" type="text" value={form.location} onChange={handleChange} style={inputStyle} />
              </div>
              <div>
                <label
                  htmlFor="budget"
                  style={{ display: 'block', fontSize: 'var(--text-sm)', fontWeight: 500, marginBottom: '0.4rem' }}
                >
                  Estimated Budget
                </label>
                <input id="budget" name="budget" type="text" value={form.budget} onChange={handleChange} style={inputStyle} />
              </div>
            </div>

            <div style={{ marginBottom: '1.25rem' }}>
              <label
                htmlFor="requirements"
                style={{ display: 'block', fontSize: 'var(--text-sm)', fontWeight: 500, marginBottom: '0.4rem' }}
              >
                Project Requirements *
              </label>
              <textarea
                id="requirements"
                name="requirements"
                rows={3}
                value={form.requirements}
                onChange={handleChange}
                aria-invalid={Boolean(errors.requirements)}
                aria-describedby={errors.requirements ? 'err-requirements' : undefined}
                style={inputStyle}
                required
              />
              {errors.requirements && (
                <p id="err-requirements" style={{ color: 'var(--color-status-error)', fontSize: 'var(--text-xs)', margin: '0.35rem 0 0' }}>
                  {errors.requirements}
                </p>
              )}
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <label
                htmlFor="message"
                style={{ display: 'block', fontSize: 'var(--text-sm)', fontWeight: 500, marginBottom: '0.4rem' }}
              >
                Additional Notes
              </label>
              <textarea id="message" name="message" rows={3} value={form.message} onChange={handleChange} style={inputStyle} />
            </div>

            {status.state !== 'idle' && (
              <div
                role="status"
                aria-live="polite"
                style={{
                  padding: '0.9rem 1rem',
                  marginBottom: '1.25rem',
                  border: '1px solid currentColor',
                  color:
                    status.state === 'error'
                      ? 'var(--color-status-error)'
                      : status.state === 'success'
                        ? 'var(--color-status-success)'
                        : 'var(--color-ink)',
                  fontSize: 'var(--text-sm)',
                }}
              >
                {status.message}
              </div>
            )}

            <button
              type="submit"
              className="btn btn--primary"
              disabled={status.state === 'loading'}
            >
              {status.state === 'loading' ? 'Submitting...' : 'Submit Enquiry'}
            </button>
          </form>

          <aside className="editorial-split__aside">
            <span className="spec-label">Studio Coordinates</span>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.75rem', margin: '0 0 1rem' }}>
              {siteConfig.brandName}
            </h2>
            {email || phone || address ? (
              <dl style={{ margin: 0 }}>
                {email && (
                  <>
                    <dt style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', textTransform: 'uppercase', color: 'var(--color-ink-subtle)' }}>
                      Email
                    </dt>
                    <dd style={{ margin: '0.25rem 0 1.25rem' }}>
                      <a href={`mailto:${email}`}>{email}</a>
                    </dd>
                  </>
                )}
                {phone && (
                  <>
                    <dt style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', textTransform: 'uppercase', color: 'var(--color-ink-subtle)' }}>
                      Telephone
                    </dt>
                    <dd style={{ margin: '0.25rem 0 1.25rem' }}>
                      <a href={`tel:${phone.replace(/\s+/g, '')}`}>{phone}</a>
                    </dd>
                  </>
                )}
                {address && (
                  <>
                    <dt style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', textTransform: 'uppercase', color: 'var(--color-ink-subtle)' }}>
                      Office Address
                    </dt>
                    <dd style={{ margin: '0.25rem 0 0' }}>{address}</dd>
                  </>
                )}
              </dl>
            ) : (
              <p style={{ color: 'var(--color-ink-muted)', margin: 0 }}>{availabilityNote}</p>
            )}
          </aside>
        </div>
      </section>
    </>
  );
}
