import { useEffect } from 'react';
import { SITE_CONFIG } from '../../data/siteConfig.js';

export function PageMeta({ title, description, path }) {
  useEffect(() => {
    const fullTitle = `${title} — ${SITE_CONFIG.brandName}`;
    document.title = fullTitle;

    const ensureMeta = (selector, attrName, attrValue, content) => {
      let tag = document.querySelector(selector);
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute(attrName, attrValue);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', content);
    };

    ensureMeta('meta[name="description"]', 'name', 'description', description);
    ensureMeta('meta[property="og:title"]', 'property', 'og:title', fullTitle);
    ensureMeta('meta[property="og:description"]', 'property', 'og:description', description);
    ensureMeta('meta[name="twitter:title"]', 'name', 'twitter:title', fullTitle);
    ensureMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);

    const origin = window.location.origin;
    const canonicalUrl = `${origin}${path}`;
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);
  }, [title, description, path]);

  return null;
}
