import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { ChevronRight, Home } from "lucide-react";
import { createPageUrl } from "@/utils";

export default function Breadcrumbs({ items = [] }) {
  useEffect(() => {
    const breadcrumbData = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://verspeak.com"
        },
        ...items.map((item, index) => ({
          "@type": "ListItem",
          "position": index + 2,
          "name": item.label,
          "item": item.url
        }))
      ]
    };

    let script = document.querySelector('script[type="application/ld+json"][data-breadcrumb]');
    if (!script) {
      script = document.createElement("script");
      script.type = "application/ld+json";
      script.setAttribute("data-breadcrumb", "true");
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(breadcrumbData);
  }, [items]);

  return (
    <nav className="flex items-center gap-2 text-sm text-gray-600 mb-6">
      <Link to={createPageUrl("Home")} className="flex items-center gap-1 hover:text-gray-900">
        <Home className="w-4 h-4" />
      </Link>
      {items.map((item, index) => (
        <div key={item.label} className="flex items-center gap-2">
          <ChevronRight className="w-4 h-4" />
          {item.url ? (
            <a href={item.url} className="hover:text-gray-900">
              {item.label}
            </a>
          ) : (
            <span>{item.label}</span>
          )}
        </div>
      ))}
    </nav>
  );
}
