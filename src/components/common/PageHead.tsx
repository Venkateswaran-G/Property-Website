import { useEffect } from 'react';
import { BRAND } from '@/constants/brand';

export interface PageHeadProps {
  title: string;
  description: string;
  noIndex?: boolean;
  canonicalPath?: string;
}

function upsertMeta(name: string, content: string, attribute: 'name' | 'property' = 'name') {
  let meta = document.querySelector<HTMLMetaElement>(`meta[${attribute}="${name}"]`);
  if (!meta) {
    meta = document.createElement('meta');
    meta.setAttribute(attribute, name);
    document.head.appendChild(meta);
  }
  meta.content = content;
}

export function PageHead({ title, description, noIndex = false, canonicalPath }: PageHeadProps) {
  useEffect(() => {
    const fullTitle = title.includes(BRAND.name) ? title : `${title} | ${BRAND.name}`;
    document.title = fullTitle;

    upsertMeta('description', description);
    upsertMeta('og:title', fullTitle, 'property');
    upsertMeta('og:description', description, 'property');
    upsertMeta('og:type', 'website', 'property');
    upsertMeta('robots', noIndex ? 'noindex, nofollow' : 'index, follow');

    if (canonicalPath) {
      let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
      if (!link) {
        link = document.createElement('link');
        link.rel = 'canonical';
        document.head.appendChild(link);
      }
      link.href = `${window.location.origin}${canonicalPath}`;
    }
  }, [title, description, noIndex, canonicalPath]);

  return null;
}
