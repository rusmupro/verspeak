import { useEffect } from "react";

export default function SEOEnhancements() {
  useEffect(() => {
    // Add preload for critical fonts
    const linkPreload = document.createElement("link");
    linkPreload.rel = "preload";
    linkPreload.as = "font";
    linkPreload.href = "https://fonts.googleapis.com/css2?family=Rounded+Mplus+1c:wght@300;400;500;700;800&display=swap";
    linkPreload.crossOrigin = "anonymous";
    document.head.appendChild(linkPreload);

    // Add dns-prefetch for external resources
    const dnsPrefetch = document.createElement("link");
    dnsPrefetch.rel = "dns-prefetch";
    dnsPrefetch.href = "https://qtrypzzcjebvfcihiynt.supabase.co";
    document.head.appendChild(dnsPrefetch);

    // Add preconnect for image CDN
    const preconnect = document.createElement("link");
    preconnect.rel = "preconnect";
    preconnect.href = "https://images.unsplash.com";
    document.head.appendChild(preconnect);

    return () => {
      if (linkPreload.parentNode) linkPreload.parentNode.removeChild(linkPreload);
      if (dnsPrefetch.parentNode) dnsPrefetch.parentNode.removeChild(dnsPrefetch);
      if (preconnect.parentNode) preconnect.parentNode.removeChild(preconnect);
    };
  }, []);

  return null;
}