import { useEffect } from 'react';

export function SEOHead({ title, description, canonicalPath = '/' }) {
  useEffect(() => {
    if (title) {
      document.title = title;
    }

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && description) {
      metaDesc.setAttribute('content', description);
    }

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle && title) {
      ogTitle.setAttribute('content', title);
    }

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc && description) {
      ogDesc.setAttribute('content', description);
    }

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      const base = import.meta.env.VITE_SITE_URL || window.location.origin;
      canonical.setAttribute('href', `${base.replace(/\/$/, '')}${canonicalPath}`);
    }
  }, [title, description, canonicalPath]);

  return null;
}
