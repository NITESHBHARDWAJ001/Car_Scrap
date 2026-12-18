import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { pageByPath, absoluteUrl } from '../data/seoPages';

// The build script writes the correct head into each static HTML file. This keeps the head in sync during
// client-side navigation between pages.
export default function Seo() {
  const { pathname } = useLocation();

  useEffect(() => {
    const page = pageByPath[pathname.replace(/\/$/, '') || '/'];
    if (!page) return;
    document.title = page.title;
    const set = (selector, attr, value) => document.head.querySelector(selector)?.setAttribute(attr, value);
    set('meta[name="description"]', 'content', page.description);
    set('link[rel="canonical"]', 'href', absoluteUrl(page.path));
    set('meta[property="og:url"]', 'content', absoluteUrl(page.path));
    set('meta[property="og:title"]', 'content', page.title);
    set('meta[property="og:description"]', 'content', page.description);
    set('meta[name="twitter:title"]', 'content', page.title);
    set('meta[name="twitter:description"]', 'content', page.description);
  }, [pathname]);

  return null;
}
