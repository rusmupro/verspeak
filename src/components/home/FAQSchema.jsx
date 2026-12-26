import { useEffect } from "react";

export default function FAQSchema() {
  useEffect(() => {
    const faqData = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is simultaneous interpretation?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Simultaneous interpretation is real-time translation of spoken words as they are being said, allowing participants to listen in their preferred language through headphones or mobile apps."
          }
        },
        {
          "@type": "Question",
          "name": "How does VERSPEAK platform work?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "VERSPEAK is a cloud-based platform that connects remote interpreters from virtual booths with event participants. Speakers' audio is transmitted to the cloud, interpreters translate in real-time, and listeners receive the translation through the mobile app or receivers."
          }
        },
        {
          "@type": "Question",
          "name": "What are the advantages of RSI over traditional interpretation?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "RSI (Remote Simultaneous Interpretation) eliminates equipment logistics, reduces costs, provides access to global interpreter talent, and allows flexible deployment for online, offline, and hybrid events without geographical constraints."
          }
        },
        {
          "@type": "Question",
          "name": "Do you provide interpreters or do we need to find our own?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "VERSPEAK provides both options. We can select qualified professional interpreters for you, or you can provide your own interpreters who connect through our platform."
          }
        },
        {
          "@type": "Question",
          "name": "What languages does VERSPEAK support?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "VERSPEAK supports over 50 languages and language combinations. Our global network of professional interpreters can handle rare and specialized language pairs."
          }
        },
        {
          "@type": "Question",
          "name": "How much does simultaneous interpretation cost?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Pricing depends on event type, duration, number of languages, participant count, and interpreter requirements. Use our pricing calculator for an instant quote or contact our team for a custom proposal."
          }
        }
      ]
    };

    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.textContent = JSON.stringify(faqData);
    document.head.appendChild(script);

    return () => {
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
    };
  }, []);

  return null;
}