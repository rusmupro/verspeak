import { useEffect } from "react";

export default function BlogPostingSchema({ title, description, image, datePublished, dateModified, author = "VERSPEAK Team" }) {
  useEffect(() => {
    if (!title) return;

    const schema = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "headline": title,
      "description": description,
      "image": image,
      "datePublished": datePublished,
      "dateModified": dateModified || datePublished,
      "author": {
        "@type": "Organization",
        "name": author,
        "logo": {
          "@type": "ImageObject",
          "url": "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6968be971d65409963f20edb/45ad9b5d4_verspeaklogopure.png"
        }
      },
      "publisher": {
        "@type": "Organization",
        "name": "VERSPEAK",
        "logo": {
          "@type": "ImageObject",
          "url": "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6968be971d65409963f20edb/45ad9b5d4_verspeaklogopure.png"
        }
      }
    };

    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);

    return () => {
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
    };
  }, [title, description, image, datePublished, dateModified, author]);

  return null;
}