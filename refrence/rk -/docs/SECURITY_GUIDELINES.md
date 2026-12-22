# Security Guidelines

## Safeguards Implemented
- **HTTP Headers (`server.js`):** Sends `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, and `Permissions-Policy: camera=(), microphone=(), geolocation=()`, and disables `x-powered-by`.
- **Body Parsing & Payload Limits:** Enforces `express.json({ limit: '64kb' })` with explicit `400` malformed-JSON and `413` payload-size error handlers.
- **Dual-Side Validation & Sanitization:** Validates types, email/phone formats, optional brief fields (`approximateSize`, `projectStage`, `timeline`, `projectReference`), and strict length bounds on both client and server (`src/lib/validation.js`). Strips ASCII control characters before storage.
- **Abuse Mitigation & Duplicate Suppression:** Implements hidden honeypot field rejection (`website`), per-IP sliding-window rate limiting (`6` requests per `10` minutes with bounded bucket cleanup), and `30`-second duplicate submission detection returning idempotently without inflating logs.
- **PII-Safe Logging & Stats:** Server logs record only reference ID and category (`Enquiry recorded: RKA-...`), never names, emails, phones, or message bodies; `/api/enquiry/stats` returns `receivedCount` only.
- **No Raw HTML Injection:** All UI rendering uses safe React bindings; no `dangerouslySetInnerHTML` or `innerHTML` is used.
- **Secret Boundary & Dependency Health:** Private relay credentials (`ENQUIRY_WEBHOOK_URL`) remain strictly server-side (`process.env`). `npm audit --omit=dev` verified **0 production dependency vulnerabilities**.

## Pre-Production Security Checklist
- Replace in-memory rate limiting and enquiry storage with a shared database/Redis store before deploying multiple server replicas or persistent production traffic.
- Enable HTTPS enforcement and HSTS at the reverse proxy or hosting platform.
- Configure `ENQUIRY_WEBHOOK_URL` or transactional SMTP credentials cleanly via environment secrets.

See also: [FORMS_AND_INTEGRATIONS.md](FORMS_AND_INTEGRATIONS.md), [PRODUCTION_READINESS.md](PRODUCTION_READINESS.md).
