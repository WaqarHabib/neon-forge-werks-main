import { useEffect } from "react";

interface SEOProps {
  title: string;
  description?: string;
  keywords?: string[];
  canonicalUrl?: string;
  jsonLd?: Record<string, any> | Record<string, any>[];
}

const ensureMeta = (name: string, content: string) => {
  let el = document.querySelector(`meta[name="${name}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute("name", name);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
};

const ensureOg = (property: string, content: string) => {
  let el = document.querySelector(`meta[property="${property}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute("property", property);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
};

const ensureCanonical = (href: string) => {
  let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }
  link.setAttribute("href", href);
};

const removeExistingJsonLd = () => {
  document.querySelectorAll('script[data-managed="seo-jsonld"]').forEach((node) => node.remove());
};

const injectJsonLd = (data: Record<string, any> | Record<string, any>[]) => {
  const script = document.createElement("script");
  script.type = "application/ld+json";
  script.setAttribute("data-managed", "seo-jsonld");
  script.text = JSON.stringify(data);
  document.head.appendChild(script);
};

const SEO = ({ title, description, keywords = [], canonicalUrl, jsonLd }: SEOProps) => {
  useEffect(() => {
    document.title = title;
    if (description) ensureMeta("description", description);
    if (keywords.length) ensureMeta("keywords", keywords.join(", "));

    ensureOg("og:title", title);
    if (description) ensureOg("og:description", description);

    const url = canonicalUrl || window.location.href;
    ensureCanonical(url);

    removeExistingJsonLd();
    if (jsonLd) injectJsonLd(jsonLd);
  }, [title, description, JSON.stringify(keywords), canonicalUrl, JSON.stringify(jsonLd)]);

  return null;
};

export default SEO;
