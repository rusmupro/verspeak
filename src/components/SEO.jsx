import { useEffect } from "react";

export default function SEO({ 
  title, 
  description, 
  keywords,
  ogImage = "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6968be971d65409963f20edb/45ad9b5d4_verspeaklogopure.png",
  ogType = "website",
  structuredData = null,
  canonical = null,
  language = "en"
}) {
  useEffect(() => {
    // Set title
    document.title = title || "VERSPEAK - Simultaneous Interpretation Platform | Live Translation for Events";

    // Set or update meta tags
    const metaTags = [
      { name: "description", content: (description || "Professional simultaneous interpretation platform for multilingual events. Real-time translation for online, hybrid & offline conferences. Global interpreter network.").substring(0, 160) },
      { name: "keywords", content: keywords || "simultaneous interpretation, RSI platform, remote interpretation, conference translation, live interpretation, online events translation, multilingual events, real-time translation" },
      { name: "viewport", content: "width=device-width, initial-scale=1.0" },
      { name: "charset", content: "utf-8" },
      
      // Open Graph
      { property: "og:title", content: title || "VERSPEAK - Live Interpretation Platform" },
      { property: "og:description", content: description || "Professional simultaneous interpretation solutions for any event" },
      { property: "og:image", content: ogImage },
      { property: "og:type", content: ogType },
      { property: "og:url", content: window.location.href },
      { property: "og:site_name", content: "VERSPEAK" },
      { property: "og:locale", content: "en_US" },
      
      // Twitter Card
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title || "VERSPEAK - Live Interpretation Platform" },
      { name: "twitter:description", content: description || "Professional simultaneous interpretation solutions" },
      { name: "twitter:image", content: ogImage },
      { name: "twitter:creator", content: "@verspeak" },
      
      // Additional SEO
      { name: "robots", content: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" },
      { name: "language", content: "English, Russian, Spanish, French, German, Chinese, Arabic" },
      { name: "author", content: "VERSPEAK" },
      { name: "apple-mobile-web-app-capable", content: "yes" },
      { name: "apple-mobile-web-app-status-bar-style", content: "black-translucent" },
      { name: "theme-color", content: "#7c3aed" },
      { name: "geo.placename", content: "Worldwide" },
      { name: "geo.region", content: "Global" },
      { name: "ICBM", content: "0,0" },
    ];

    metaTags.forEach(({ name, property, content }) => {
      if (!content) return;
      
      const selector = name ? `meta[name="${name}"]` : `meta[property="${property}"]`;
      let element = document.querySelector(selector);
      
      if (!element) {
        element = document.createElement("meta");
        if (name) element.setAttribute("name", name);
        if (property) element.setAttribute("property", property);
        document.head.appendChild(element);
      }
      
      element.setAttribute("content", content);
    });

    // Add structured data (Schema.org)
    if (structuredData) {
      let script = document.querySelector('script[type="application/ld+json"]');
      if (!script) {
        script = document.createElement("script");
        script.type = "application/ld+json";
        document.head.appendChild(script);
      }
      script.textContent = JSON.stringify(structuredData);
    }

    // Add canonical tag
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement("link");
      canonicalLink.rel = "canonical";
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.href = canonical || window.location.href.split('?')[0];

    // Add hreflang tags for multilingual support
    const baseUrl = window.location.origin + window.location.pathname;
    const hreflangs = [
      { lang: "en", url: baseUrl },
      { lang: "ru", url: baseUrl },
      { lang: "es", url: baseUrl },
      { lang: "fr", url: baseUrl },
      { lang: "de", url: baseUrl },
      { lang: "zh", url: baseUrl },
      { lang: "ar", url: baseUrl },
      { lang: "x-default", url: baseUrl }
    ];

    hreflangs.forEach(({ lang, url }) => {
      let link = document.querySelector(`link[hreflang="${lang}"]`);
      if (!link) {
        link = document.createElement("link");
        link.setAttribute("rel", "alternate");
        link.setAttribute("hreflang", lang);
        document.head.appendChild(link);
      }
      link.setAttribute("href", url);
    });

    // Add Google verification (users need to add their own code in environment)
    const googleVerification = import.meta.env.VITE_GOOGLE_SITE_VERIFICATION;
    if (googleVerification) {
      const gVerif = document.createElement("meta");
      gVerif.name = "google-site-verification";
      gVerif.content = googleVerification;
      document.head.appendChild(gVerif);
    }

    // Add Yandex verification
    const yandexVerification = import.meta.env.VITE_YANDEX_VERIFICATION;
    if (yandexVerification) {
      const yVerif = document.createElement("meta");
      yVerif.name = "yandex-verification";
      yVerif.content = yandexVerification;
      document.head.appendChild(yVerif);
    }
  }, [title, description, keywords, ogImage, ogType, structuredData, canonical, language]);

  return null;
}