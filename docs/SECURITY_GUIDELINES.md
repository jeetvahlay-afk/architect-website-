# Security Guidelines

## Baseline
- Keep dependencies maintained and review security advisories.
- Validate and sanitize untrusted input on the server.
- Use secure transport in production.
- Apply appropriate security headers.
- Configure CORS narrowly when an API is used.
- Rate-limit public submission endpoints.
- Protect secrets and rotate exposed credentials.
- Avoid logging personal data, tokens or credentials.
- Keep dependencies and permissions to the minimum required.

## Forms and APIs
Use server-side validation and abuse protection. Do not trust client-side validation alone.

## Release checks
Review dependency vulnerabilities, exposed environment values, authentication/authorization requirements and production error handling before deployment.
