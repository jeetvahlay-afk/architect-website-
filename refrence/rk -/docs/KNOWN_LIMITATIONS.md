# Known Limitations and Open Decisions

## Unverified Client Information (Placeholders Active)
- Final RK Architect logo mark (currently editorial wordmark typography in `Cormorant Garamond`).
- Studio founding date, team/principal biographies, employee count, awards, and statutory registration numbers (held in explicit `Verified Profiles Pending Sign-Off` slots on `/about`).
- Verified commissioned project locations, clients, built areas, completion dates, and client testimonials (`PROJECTS_CATALOG` entries carry `isIllustrative: true` and `completionYear: null`).
- Confirmed studio office street address, direct telephone number, business hours, and official mailbox (`SITE_CONFIG.contactPlaceholder` uses `studio@rk-architect.example` pending sign-off).
- Formal Privacy Policy and Terms & Conditions copy pending counsel review.

## Technical & Runtime Limitations
- **3D Models:** `/construction` 5-stage assembly and `/architecture` 3D masterplan study use original procedural Three.js geometry as illustrative demonstration models rather than commissioned client BIM/GLB files.
- **Enquiry Persistence & Outbound Email Relay:** `POST /api/enquiry` validates inputs server-side, stores submissions in bounded server memory (`max 250` records), and supports optional JSON forwarding via `ENQUIRY_WEBHOOK_URL`. Outbound dispatch requires configuring `ENQUIRY_WEBHOOK_URL` (or an SMTP/database adapter) in the production environment; without it, submissions return `deliveryMode: "server-recorded"`.
- **Rate Limiter Scope:** Sliding-window IP rate limiting (`6` requests per `10` minutes) is in-memory per Node process; multi-instance horizontal scaling should swap in a shared store (e.g., Redis).
- **Live Visual Browser QA:** Chrome DevTools MCP could not attach in this workspace environment (`ENOENT` on `C:\Users\Sisod\AppData\Local\Google\Chrome\User Data\DevToolsActivePort` because `chrome://inspect/#remote-debugging` was not active). Complete visual, interactive, and mobile viewport inspection in Chrome once remote debugging is enabled.

See also: [FINAL_WEBSITE_AUDIT.md](FINAL_WEBSITE_AUDIT.md), [PRODUCTION_READINESS.md](PRODUCTION_READINESS.md).
