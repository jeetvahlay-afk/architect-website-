import { useEffect } from 'react';
import { siteConfig } from '../data/siteConfig';

export function useDocumentMeta({ title, description, canonicalPath = '/' }) {
  useEffect(() => {
    if (title) {
      document.title = title;
    }
    if (description) {
      let meta = document.querySelector('meta[name="description"]');
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute('name', 'description');
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', description);
    }

    const baseUrl = siteConfig.siteUrl.replace(/\/$/, '');
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', `${baseUrl}${canonicalPath}`);
  }, [title, description, canonicalPath]);
}
