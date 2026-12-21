# Environment Configuration (`docs/ENVIRONMENT_CONFIGURATION.md`)

## Environment Variables (`.env.example`)
Only `VITE_`-prefixed variables are exposed to the client bundle. Never place server secrets in frontend `.env` files.

| Variable | Purpose | Default |
|---|---|---|
| `VITE_ENQUIRY_ENDPOINT` | HTTPS POST endpoint for contact/consultation form submissions | Unset (validation preview mode) |
| `VITE_SITE_URL` | Canonical base URL for SEO metadata | `https://architect-website.wasmer.app` |
| `VITE_CONTACT_EMAIL` | Verified studio email address (renders `mailto:` link only when set) | Unset |
| `VITE_CONTACT_PHONE` | Verified studio telephone number (renders `tel:` link only when set) | Unset |
| `VITE_OFFICE_ADDRESS` | Verified studio office address | Unset |
