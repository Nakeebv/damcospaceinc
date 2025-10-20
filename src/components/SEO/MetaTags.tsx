import { useEffect } from 'react';

interface MetaTagsProps {
  title?: string;
  description?: string;
  keywords?: string;
  ogImage?: string;
  ogType?: string;
}

export function MetaTags({
  title = 'DAMCO SPACE INC - Transform Your Business with Custom Software Solutions',
  description = 'Expert software development services including SaaS applications, MVP development, AI automation, system integration, and custom solutions. Over a decade of experience delivering results.',
  keywords = 'software development, SaaS development, MVP development, AI automation, system integration, web applications, custom software, Damco Space',
  ogImage = '/og-image.jpg',
  ogType = 'website'
}: MetaTagsProps) {
  useEffect(() => {
    document.title = title;

    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', description);
    } else {
      const meta = document.createElement('meta');
      meta.name = 'description';
      meta.content = description;
      document.head.appendChild(meta);
    }

    const metaKeywords = document.querySelector('meta[name="keywords"]');
    if (metaKeywords) {
      metaKeywords.setAttribute('content', keywords);
    } else {
      const meta = document.createElement('meta');
      meta.name = 'keywords';
      meta.content = keywords;
      document.head.appendChild(meta);
    }
  }, [title, description, keywords, ogImage, ogType]);

  return null;
}
