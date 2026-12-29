import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { ConsultationFormCard } from '../home/ConsultationFormCard.jsx';

/**
 * Accessible modal dialog wrapping the studio enquiry form, triggered from the Hero CTA.
 */
export function QuoteModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open || typeof document === 'undefined') return null;

  return createPortal(
    <div
      className="quote-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Request a project quote"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="quote-modal-dialog">
        <ConsultationFormCard idPrefix="quote-modal" onClose={onClose} />
      </div>
    </div>,
    document.body
  );
}
