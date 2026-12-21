# Forms and Integrations

## Contact & Project Enquiry Form (`src/pages/ContactPage.jsx`)
Supports Consultation, Construction, Architecture, Interior Design, and General enquiries.

### Implemented Fields
- Full Name (required)
- Email Address (required, regex validated)
- Phone Number (required)
- Project Category (pre-filled from `?category=` query parameter)
- Project Location
- Estimated Budget
- Project Requirements (required)
- Additional Notes
- Hidden `website` honeypot field for automated spam filtering

### Submission Behavior
When `VITE_ENQUIRY_ENDPOINT` is defined in `.env`, the form sends a `POST` JSON request and handles `loading`, `success`, and `error` states. When `VITE_ENQUIRY_ENDPOINT` is unset, it explicitly informs the user that no submission backend is configured rather than displaying a fake success message.
