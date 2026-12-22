# Forms and Integrations

## Implemented Enquiry Workflow
- **Frontend Component:** `src/components/EnquiryForm.tsx`
- **Shared Validation:** `src/lib/validation.ts` (`validateEnquiryPayload`, `sanitizeEnquiryText`)
- **Backend Endpoints (`server.ts`):**
  - `POST /api/enquiry` — Validates payload, checks honeypot field (`website`), applies per-IP sliding-window rate limit (6 submissions / 10 minutes), strips control characters, assigns a unique `RKA-YYYY-XXXXXX` reference ID, stores the entry in server memory, and returns HTTP `201`.
  - `GET /api/enquiry/stats` — Returns aggregate `receivedCount` only (no personal data exposed).
  - `GET /api/health` — Returns service health and `outboundRelayConfigured` boolean.

## Fields Supported
- Required: `fullName`, `email`, `category`, `requirements` (minimum 10 characters).
- Optional: `phone`, `location`, `budget`, `message`.
- Spam Trap: `website` (hidden honeypot; non-empty values return HTTP `400`).

## Important Production Limitation
The server currently validates and records enquiries inside a bounded in-memory array (`max 250` items) for demonstration reliability without external credentials. It **does not yet forward emails or persist across server restarts**. Configure a persistent database or server-side email relay (via `ENQUIRY_WEBHOOK_URL` / `ENQUIRY_NOTIFY_EMAIL`) before public launch.

See also: [SECURITY_GUIDELINES.md](SECURITY_GUIDELINES.md), [ENVIRONMENT_CONFIGURATION.md](ENVIRONMENT_CONFIGURATION.md).
