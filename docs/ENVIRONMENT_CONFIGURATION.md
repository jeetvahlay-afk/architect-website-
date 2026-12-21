# Environment Configuration

## Environment Variables (`.env.example`)
Only `VITE_`-prefixed variables are exposed to the Vite client bundle. Never place private API keys or secrets in frontend `.env` files.

| Variable | Purpose | Default |
|---|---|---|
| `VITE_ENQUIRY_ENDPOINT` | HTTPS POST endpoint for contact/consultation form submissions | Unset (preview validation mode) |
| `VITE_SITE_URL` | Canonical base URL for SEO metadata | `https://rkarchitect.example.com` |
