import { useEffect } from "react";

function setMetaTag(selector: string, content: string) {
  const el = document.querySelector(selector);
  if (el) el.setAttribute("content", content);
}

export function usePageMeta(title: string, description: string) {
  useEffect(() => {
    const full = `${title} · Know Flow AI`;
    document.title = full;
    setMetaTag('meta[name="description"]', description);
    setMetaTag('meta[property="og:title"]', full);
    setMetaTag('meta[property="og:description"]', description);
  }, [title, description]);
}
