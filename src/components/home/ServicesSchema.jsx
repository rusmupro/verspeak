import { useEffect } from "react";

export default function ServicesSchema() {
  useEffect(() => {
    const structuredData = {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "name": "VERSPEAK",
      "description": "Remote Simultaneous Interpretation Platform",
      "url": "https://verspeak.com",
      "telephone": "+1-XXX-XXX-XXXX",
      "email": "info@verspeak.io",
      "service": [
        {
          "@type": "Service",
          "name": "Offline Events Interpretation",
          "description": "Professional simultaneous interpretation for offline events with on-site interpreters",
          "url": "https://verspeak.com/offline-events"
        },
        {
          "@type": "Service",
          "name": "Online Events Interpretation",
          "description": "Complete RSI system for virtual events with remote interpreters",
          "url": "https://verspeak.com/online-events"
        },
        {
          "@type": "Service",
          "name": "Hybrid Events Interpretation",
          "description": "Seamless interpretation for mixed online and offline participants",
          "url": "https://verspeak.com/hybrid-events"
        }
      ],
      "areaServed": {
        "@type": "Continent",
        "name": "Worldwide"
      }
    };

    let script = document.querySelector('script[type="application/ld+json"][data-services]');
    if (!script) {
      script = document.createElement("script");
      script.type = "application/ld+json";
      script.setAttribute("data-services", "true");
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(structuredData);

    return () => {
      if (script) script.remove();
    };
  }, []);

  return null;
}
