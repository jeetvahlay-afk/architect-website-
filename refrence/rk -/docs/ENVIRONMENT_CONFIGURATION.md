# Environment Configuration

Template variables are committed in `.env.example` with safe placeholder values only. Never commit real secrets or `.env` files.

| Variable | Exposure | Purpose | Required Now |
|---|---|---|---|
| `GEMINI_API_KEY` | Server only | Reserved template variable (not called by RK Architect unless AI features are added) | No |
| `APP_URL` | Server only | Hosted base URL for self-referential links | Optional |
| `PORT` | Server only | Express listen port (defaults to `3000`) | No |
| `ENQUIRY_WEBHOOK_URL` | Server only | Future outbound relay endpoint for forwarding validated enquiries | No (future) |
| `ENQUIRY_NOTIFY_EMAIL` | Server only | Future notification inbox address paired with outbound relay | No (future) |

## Security Rules
- Never prefix private keys or webhook URLs with `VITE_`.
- Restart the server after changing `.env` values.

See also: [SECURITY_GUIDELINES.md](SECURITY_GUIDELINES.md), [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md).
