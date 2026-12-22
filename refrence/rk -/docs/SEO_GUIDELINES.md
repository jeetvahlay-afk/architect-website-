# SEO Guidelines

## Implemented Technical SEO
- **Base Metadata (`index.html`):** Branded `<title>`, meta description, OpenGraph tags, Twitter Card (`summary_large_image`), `theme-color`, and Schema.org `Organization` JSON-LD (omitting unverified addresses, phone numbers, ratings, or awards).
- **Per-Route Metadata (`src/components/PageMeta.tsx`):** Dynamically updates `<title>`, `<meta name="description">`, `og:title`, `og:description`, `twitter:title`, `twitter:description`, and `<link rel="canonical">`.
- **Crawl Directives (`public/robots.txt`):** Allows public route crawling and disallows `/api/`.
- **Sitemap (`public/sitemap.xml`):** Lists `/`, `/construction`, `/architecture`, `/interior-design`, `/projects`, `/about`, and `/contact`. Update with absolute production domain URLs once hosting domain is confirmed.

## Content Integrity Rules
- Never add fabricated street addresses, service areas, star ratings, or project completion claims to metadata or JSON-LD.
- Keep all essential marketing and technical copy in semantic HTML rather than rendering copy solely inside WebGL canvases.

See also: [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md), [KNOWN_LIMITATIONS.md](KNOWN_LIMITATIONS.md).
