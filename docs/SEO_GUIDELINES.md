# SEO Guidelines (`docs/SEO_GUIDELINES.md`)

## Technical SEO Implementation
- **Dynamic Per-Route Metadata (`src/hooks/useDocumentMeta.js`):** Updates `document.title`, `<meta name="description">`, and `<link rel="canonical">` dynamically per route using `siteConfig.siteUrl`.
- **Static Metadata (`index.html`):** Includes Open Graph tags, canonical URL (`https://architect-website.wasmer.app/`), semantic viewport tag, and inline SVG monogram favicon.
- **Crawler Files:** `public/robots.txt` and `public/sitemap.xml` cover all primary routes (`/`, `/construction`, `/architecture`, `/interior-design`, `/projects`, `/about`, `/contact`) using the verified deployment domain.
- **Content Integrity:** No fabricated office addresses, local-SEO city stuffing, or unverified service claims are included.
