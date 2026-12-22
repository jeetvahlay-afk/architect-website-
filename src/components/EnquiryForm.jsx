import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, Check, CheckCircle2, Copy, Loader2, X } from 'lucide-react';
import { ARCHITECTURAL_EASE } from './MotionPrimitives.jsx';
import {
  BUDGET_RANGES,
  ENQUIRY_CATEGORIES,
  PROJECT_STAGES,
  TARGET_TIMELINES,
  resolveEnquiryCategory,
  validateEnquiryPayload,
} from '../lib/validation.js';

const INPUT_CLASS =
  'w-full border border-[#231F1B]/18 bg-[#FAF8F4] px-4 py-3 text-base sm:text-sm text-[#231F1B] placeholder:text-[#7D7469] focus:border-[#8C6B4A] focus:bg-[#FFFFFF] focus:outline-none transition-colors min-h-[46px]';

const CATEGORY_GUIDANCE = {
  'Construction Enquiry':
    'Helpful context: plot access width, soil/demolition readiness, and whether structural engineering drawings already exist.',
  'Residential Construction':
    'Helpful context: plot dimensions, desired built-up floors, and whether design documentation is already complete.',
  'Commercial Construction':
    'Helpful context: required clear-span floor plate, basement/parking expectations, and phasing requirements.',
  'Architectural Design':
    'Helpful context: site topography, orientation, lifestyle or operational brief, and target spatial character.',
  'Interior Design':
    'Helpful context: shell readiness status, target room scope, lighting ambitions, and custom millwork requirements.',
  'Turnkey Project':
    'Helpful context: whether land is acquired, single-point delivery expectations, and target occupation horizon.',
  'General Consultation':
    'Helpful context: site feasibility questions, pre-purchase evaluation, or statutory planning advice needed.',
};

export function EnquiryForm({
  defaultCategory,
  defaultRequirements,
  linkedProject = null,
}) {
  const initialCategory = linkedProject
    ? resolveEnquiryCategory(linkedProject.category)
    : resolveEnquiryCategory(defaultCategory);

  const [projectRef, setProjectRef] = useState(
    linkedProject ? `${linkedProject.id} · ${linkedProject.title}` : '',
  );

  const [values, setValues] = useState({
    fullName: '',
    email: '',
    phone: '',
    category: initialCategory,
    location: '',
    approximateSize: '',
    projectStage: PROJECT_STAGES[0],
    timeline: TARGET_TIMELINES[0],
    budget: BUDGET_RANGES[0],
    requirements: defaultRequirements ?? '',
    message: '',
    website: '',
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState(null);
  const [receipt, setReceipt] = useState(null);
  const [copiedId, setCopiedId] = useState(false);

  useEffect(() => {
    const resolved = linkedProject
      ? resolveEnquiryCategory(linkedProject.category)
      : defaultCategory
      ? resolveEnquiryCategory(defaultCategory)
      : null;

    setProjectRef(linkedProject ? `${linkedProject.id} · ${linkedProject.title}` : '');

    if (resolved || defaultRequirements) {
      setValues((prev) => ({
        ...prev,
        category: resolved ?? prev.category,
        requirements: defaultRequirements ?? prev.requirements,
      }));
    }
  }, [defaultCategory, defaultRequirements, linkedProject]);

  const updateField = (field, nextValue) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (field !== 'website' && errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (serverError) {
      setServerError(null);
    }
  };

  const handleCopyReference = async () => {
    if (!receipt?.referenceId || !navigator?.clipboard?.writeText) {
      return;
    }
    try {
      await navigator.clipboard.writeText(receipt.referenceId);
      setCopiedId(true);
      setTimeout(() => setCopiedId(false), 2000);
    } catch {
      setCopiedId(false);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) {
      return;
    }
    setServerError(null);

    const payload = {
      ...values,
      projectReference: projectRef,
    };

    const check = validateEnquiryPayload(payload);
    if (!check.isValid) {
      setErrors(check.errors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await response.json();

      if (!response.ok || !data.ok || !data.referenceId) {
        if (data.fieldErrors) {
          setErrors(data.fieldErrors);
        }
        setServerError(
          data.error ?? 'Unable to record your enquiry. Please review the highlighted fields and try again.',
        );
        return;
      }

      setReceipt({
        referenceId: data.referenceId,
        receivedAt: data.receivedAt ?? new Date().toISOString(),
        category: data.category ?? values.category,
        deliveryMode: data.deliveryMode ?? 'server-recorded',
        note: data.note ?? 'Enquiry validated and recorded on the server.',
      });
    } catch {
      setServerError('Network connection error while submitting your enquiry. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (receipt) {
    return (
      <motion.div
        role="status"
        aria-live="polite"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: ARCHITECTURAL_EASE }}
        className="border border-[#2E6B47]/45 bg-[#FFFFFF] p-7 sm:p-10 space-y-6"
        data-testid="enquiry-confirmation"
      >
        <div className="flex items-start gap-3.5">
          <CheckCircle2 className="w-6 h-6 text-[#2E6B47] shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-1">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#2E6B47]">
              Brief Recorded
            </p>
            <h2 className="font-display text-3xl sm:text-4xl text-[#231F1B]">
              Consultation Dossier Created
            </h2>
            <p className="text-sm text-[#524B43] leading-relaxed">{receipt.note}</p>
          </div>
        </div>

        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-5 py-5 border-y border-[#231F1B]/12 text-sm">
          <div>
            <dt className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#6E655B]">
              Reference ID
            </dt>
            <dd className="mt-1 flex items-center gap-3">
              <span className="font-mono font-semibold text-[#231F1B] tabular-nums">
                {receipt.referenceId}
              </span>
              <button
                type="button"
                onClick={handleCopyReference}
                aria-label="Copy reference ID"
                className="inline-flex items-center gap-1 border border-[#231F1B]/18 px-2.5 py-1 text-[11px] font-mono text-[#524B43] hover:text-[#231F1B] hover:border-[#8C6B4A] transition-colors cursor-pointer"
              >
                {copiedId ? (
                  <>
                    <Check className="w-3 h-3 text-[#2E6B47]" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" aria-hidden="true" />
                    Copy
                  </>
                )}
              </button>
            </dd>
          </div>
          <div>
            <dt className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#6E655B]">
              Discipline
            </dt>
            <dd className="text-[#231F1B] mt-1">{receipt.category}</dd>
          </div>
          <div>
            <dt className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#6E655B]">
              Recorded Timestamp (UTC)
            </dt>
            <dd className="font-mono text-[#231F1B] mt-1 tabular-nums">{receipt.receivedAt}</dd>
          </div>
          <div>
            <dt className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#6E655B]">
              Status Mode
            </dt>
            <dd className="font-mono text-xs text-[#524B43] mt-1">{receipt.deliveryMode}</dd>
          </div>
        </dl>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs text-[#524B43]">
            Save your reference ID to include with any site drawings or photographs during follow-up.
          </p>
          <button
            type="button"
            onClick={() => {
              setReceipt(null);
              setCopiedId(false);
              setValues({
                fullName: '',
                email: '',
                phone: '',
                category: ENQUIRY_CATEGORIES[0],
                location: '',
                approximateSize: '',
                projectStage: PROJECT_STAGES[0],
                timeline: TARGET_TIMELINES[0],
                budget: BUDGET_RANGES[0],
                requirements: '',
                message: '',
                website: '',
              });
            }}
            className="inline-flex items-center justify-center bg-[#231F1B] hover:bg-[#8C6B4A] text-[#FAF8F4] px-6 py-3 text-xs uppercase tracking-[0.2em] font-semibold transition-colors cursor-pointer"
          >
            Submit Another Brief
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="border border-[#231F1B]/12 bg-[#FFFFFF] p-6 sm:p-10 space-y-8"
      aria-label="Project consultation enquiry form"
    >
      {/* Honeypot trap */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="enquiry-website">Leave this field empty</label>
        <input
          id="enquiry-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website ?? ''}
          onChange={(e) => updateField('website', e.target.value)}
        />
      </div>

      {/* Linked Project Context Banner (when navigated cleanly from /projects/:slug) */}
      {projectRef && (
        <div className="flex flex-wrap items-center justify-between gap-3 border border-[#8C6B4A]/40 bg-[#FAF8F4] px-4 py-3 text-xs">
          <div>
            <span className="font-mono uppercase tracking-[0.18em] text-[#8C6B4A] mr-2">
              Referenced Study:
            </span>
            <span className="font-medium text-[#231F1B]">{projectRef}</span>
          </div>
          <button
            type="button"
            onClick={() => setProjectRef('')}
            aria-label="Remove project reference context"
            className="inline-flex items-center gap-1 text-[#524B43] hover:text-[#231F1B] transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
            Clear Reference
          </button>
        </div>
      )}

      {serverError && (
        <div
          role="alert"
          className="border border-[#A63A3A]/45 bg-[#FDF3F3] text-[#8F2828] p-4 flex items-start gap-2.5 text-sm"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          <p>{serverError}</p>
        </div>
      )}

      {/* Group 01 — Personal Information */}
      <fieldset className="space-y-5">
        <legend className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#8C6B4A] pb-2 border-b border-[#231F1B]/12 w-full">
          01 / Contact Details
        </legend>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="space-y-1.5">
            <label htmlFor="enquiry-fullName" className="block text-sm font-medium text-[#231F1B]">
              Full Name <span className="text-[#8C6B4A]">*</span>
            </label>
            <input
              id="enquiry-fullName"
              name="fullName"
              type="text"
              required
              autoComplete="name"
              placeholder="Your name"
              value={values.fullName}
              onChange={(e) => updateField('fullName', e.target.value)}
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? 'error-fullName' : undefined}
              className={INPUT_CLASS}
            />
            {errors.fullName && (
              <p id="error-fullName" className="text-xs text-[#A13D3A] mt-1">
                {errors.fullName}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <label htmlFor="enquiry-email" className="block text-sm font-medium text-[#231F1B]">
              Email Address <span className="text-[#8C6B4A]">*</span>
            </label>
            <input
              id="enquiry-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="name@domain.com"
              value={values.email}
              onChange={(e) => updateField('email', e.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'error-email' : undefined}
              className={INPUT_CLASS}
            />
            {errors.email && (
              <p id="error-email" className="text-xs text-[#A13D3A] mt-1">
                {errors.email}
              </p>
            )}
          </div>

          <div className="space-y-1.5 sm:col-span-2 sm:max-w-[calc(50%-0.75rem)]">
            <label htmlFor="enquiry-phone" className="block text-sm font-medium text-[#231F1B]">
              Telephone <span className="text-xs text-[#6E655B] font-normal">(optional)</span>
            </label>
            <input
              id="enquiry-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              placeholder="+91 ... or local format"
              value={values.phone}
              onChange={(e) => updateField('phone', e.target.value)}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? 'error-phone' : undefined}
              className={INPUT_CLASS}
            />
            {errors.phone && (
              <p id="error-phone" className="text-xs text-[#A13D3A] mt-1">
                {errors.phone}
              </p>
            )}
          </div>
        </div>
      </fieldset>

      {/* Group 02 — Project Context & Conditional Parameters */}
      <fieldset className="space-y-5 pt-2">
        <legend className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#8C6B4A] pb-2 border-b border-[#231F1B]/12 w-full">
          02 / Project Scope & Parameters
        </legend>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="space-y-1.5">
            <label htmlFor="enquiry-category" className="block text-sm font-medium text-[#231F1B]">
              Service / Discipline <span className="text-[#8C6B4A]">*</span>
            </label>
            <select
              id="enquiry-category"
              name="category"
              value={values.category}
              onChange={(e) => updateField('category', e.target.value)}
              aria-invalid={Boolean(errors.category)}
              aria-describedby={errors.category ? 'error-category' : undefined}
              className={INPUT_CLASS}
            >
              {ENQUIRY_CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
            {errors.category && (
              <p id="error-category" className="text-xs text-[#A13D3A] mt-1">
                {errors.category}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <label htmlFor="enquiry-stage" className="block text-sm font-medium text-[#231F1B]">
              Current Project Stage{' '}
              <span className="text-xs text-[#6E655B] font-normal">(optional)</span>
            </label>
            <select
              id="enquiry-stage"
              name="projectStage"
              value={values.projectStage}
              onChange={(e) => updateField('projectStage', e.target.value)}
              className={INPUT_CLASS}
            >
              {PROJECT_STAGES.map((stage) => (
                <option key={stage} value={stage}>
                  {stage}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="enquiry-location" className="block text-sm font-medium text-[#231F1B]">
              Site / City Location{' '}
              <span className="text-xs text-[#6E655B] font-normal">(optional)</span>
            </label>
            <input
              id="enquiry-location"
              name="location"
              type="text"
              placeholder="City, region, or site context"
              value={values.location}
              onChange={(e) => updateField('location', e.target.value)}
              aria-invalid={Boolean(errors.location)}
              aria-describedby={errors.location ? 'error-location' : undefined}
              className={INPUT_CLASS}
            />
            {errors.location && (
              <p id="error-location" className="text-xs text-[#A13D3A] mt-1">
                {errors.location}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <label htmlFor="enquiry-size" className="block text-sm font-medium text-[#231F1B]">
              Approximate Area{' '}
              <span className="text-xs text-[#6E655B] font-normal">(optional)</span>
            </label>
            <input
              id="enquiry-size"
              name="approximateSize"
              type="text"
              placeholder="e.g., 3,500 sq ft or plot footprint"
              value={values.approximateSize}
              onChange={(e) => updateField('approximateSize', e.target.value)}
              aria-invalid={Boolean(errors.approximateSize)}
              aria-describedby={errors.approximateSize ? 'error-approximateSize' : undefined}
              className={INPUT_CLASS}
            />
            {errors.approximateSize && (
              <p id="error-approximateSize" className="text-xs text-[#A13D3A] mt-1">
                {errors.approximateSize}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <label htmlFor="enquiry-timeline" className="block text-sm font-medium text-[#231F1B]">
              Target Schedule{' '}
              <span className="text-xs text-[#6E655B] font-normal">(optional)</span>
            </label>
            <select
              id="enquiry-timeline"
              name="timeline"
              value={values.timeline}
              onChange={(e) => updateField('timeline', e.target.value)}
              className={INPUT_CLASS}
            >
              {TARGET_TIMELINES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="enquiry-budget" className="block text-sm font-medium text-[#231F1B]">
              Estimated Budget Range{' '}
              <span className="text-xs text-[#6E655B] font-normal">(optional)</span>
            </label>
            <select
              id="enquiry-budget"
              name="budget"
              value={values.budget}
              onChange={(e) => updateField('budget', e.target.value)}
              className={INPUT_CLASS}
            >
              {BUDGET_RANGES.map((range) => (
                <option key={range} value={range}>
                  {range}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Dynamic Contextual Guidance Note */}
        <p className="border-l-2 border-[#8C6B4A] pl-3.5 py-1 text-xs text-[#524B43] bg-[#FAF8F4]">
          {CATEGORY_GUIDANCE[values.category] ?? CATEGORY_GUIDANCE['General Consultation']}
        </p>
      </fieldset>

      {/* Group 03 — Project Requirements */}
      <fieldset className="space-y-5 pt-2">
        <legend className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#8C6B4A] pb-2 border-b border-[#231F1B]/12 w-full">
          03 / Project Brief & Notes
        </legend>

        <div className="space-y-1.5">
          <label
            htmlFor="enquiry-requirements"
            className="block text-sm font-medium text-[#231F1B]"
          >
            Project Requirements <span className="text-[#8C6B4A]">*</span>
          </label>
          <textarea
            id="enquiry-requirements"
            name="requirements"
            rows={5}
            required
            placeholder="Outline your spatial objectives, plot status, renovation scope, or construction expectations."
            value={values.requirements}
            onChange={(e) => updateField('requirements', e.target.value)}
            aria-invalid={Boolean(errors.requirements)}
            aria-describedby={errors.requirements ? 'error-requirements' : undefined}
            className={`${INPUT_CLASS} resize-y`}
          />
          {errors.requirements && (
            <p id="error-requirements" className="text-xs text-[#A13D3A] mt-1">
              {errors.requirements}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="enquiry-message" className="block text-sm font-medium text-[#231F1B]">
            Additional Context <span className="text-xs text-[#6E655B] font-normal">(optional)</span>
          </label>
          <textarea
            id="enquiry-message"
            name="message"
            rows={3}
            placeholder="Any existing drawings, site constraints, or preferred consultation window."
            value={values.message}
            onChange={(e) => updateField('message', e.target.value)}
            className={`${INPUT_CLASS} resize-y`}
          />
        </div>
      </fieldset>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-[#231F1B]/12">
        <p className="text-xs text-[#6E655B]">
          Fields marked * are required. Validated client- and server-side with spam protection.
        </p>
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center gap-2 bg-[#231F1B] hover:bg-[#8C6B4A] disabled:opacity-60 text-[#FAF8F4] px-7 py-3.5 text-xs uppercase tracking-[0.2em] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
          {isSubmitting ? 'Submitting Brief' : 'Submit Project Brief'}
        </button>
      </div>
    </form>
  );
}
