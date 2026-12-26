import { useEffect } from "react";

export default function ProductSchema() {
  useEffect(() => {
    const productData = {
      "@context": "https://schema.org",
      "@type": "Product",
      "name": "VERSPEAK - Simultaneous Interpretation Platform",
      "description": "Professional simultaneous interpretation platform for multilingual events. Remote, online, hybrid and offline event translation solutions with global network of certified interpreters.",
      "brand": {
        "@type": "Brand",
        "name": "VERSPEAK"
      },
      "image": [
        "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6968be971d65409963f20edb/45ad9b5d4_verspeaklogopure.png"
      ],
      "offers": {
        "@type": "AggregateOffer",
        "availability": "https://schema.org/InStock",
        "offerCount": "4",
        "priceCurrency": "USD",
        "lowPrice": "300",
        "highPrice": "5000",
        "offers": [
          {
            "@type": "Offer",
            "name": "Online Event Simultaneous Interpretation",
            "description": "Live simultaneous interpretation for online events with professional interpreters",
            "price": "300",
            "priceCurrency": "USD",
            "availability": "https://schema.org/InStock"
          },
          {
            "@type": "Offer",
            "name": "Offline Event Simultaneous Interpretation",
            "description": "Professional simultaneous interpretation service for in-person conferences and events",
            "price": "500",
            "priceCurrency": "USD",
            "availability": "https://schema.org/InStock"
          },
          {
            "@type": "Offer",
            "name": "Hybrid Event Interpretation",
            "description": "Seamless interpretation for hybrid events with both online and offline participants",
            "price": "400",
            "priceCurrency": "USD",
            "availability": "https://schema.org/InStock"
          },
          {
            "@type": "Offer",
            "name": "Remote Simultaneous Interpretation (RSI)",
            "description": "Cost-effective remote interpretation with interpreters connecting from virtual booths worldwide",
            "price": "350",
            "priceCurrency": "USD",
            "availability": "https://schema.org/InStock"
          }
        ]
      },
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.9",
        "ratingCount": "150",
        "bestRating": "5",
        "worstRating": "1"
      },
      "review": [
        {
          "@type": "Review",
          "author": {
            "@type": "Person",
            "name": "Conference Organizer"
          },
          "datePublished": "2025-12-01",
          "reviewRating": {
            "@type": "Rating",
            "ratingValue": "5",
            "bestRating": "5",
            "worstRating": "1"
          },
          "reviewBody": "Outstanding simultaneous interpretation platform. Professional service, easy to use, and global interpreter network is impressive."
        }
      ],
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Event Interpretation Services",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Simultaneous Interpretation"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Remote Interpretation"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Conference Translation"
            }
          }
        ]
      }
    };

    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.textContent = JSON.stringify(productData);
    document.head.appendChild(script);

    return () => {
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
    };
  }, []);

  return null;
}