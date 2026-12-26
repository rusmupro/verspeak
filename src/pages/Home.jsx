import React from "react";
import { motion } from "framer-motion";
import SEO from "@/components/SEO";
import SEOEnhancements from "@/components/SEOEnhancements";
import FAQSchema from "@/components/home/FAQSchema";
import ProductSchema from "@/components/home/ProductSchema";
import HeroSection from "@/components/home/HeroSection";
import AboutSection from "@/components/home/AboutSection";
import ServicesSection from "@/components/home/ServicesSection";
import CaseStudiesSection from "@/components/home/CaseStudiesSection";
import QuizSection from "@/components/home/QuizSection";
import BlogCardsSection from "@/components/home/BlogCardsSection";
import FAQSection from "@/components/home/FAQSection";
import ServicesSchema from "@/components/home/ServicesSchema";


export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "VERSPEAK",
    "description": "Live simultaneous interpretation platform for multilingual events",
      "url": "https://verspeak.com",
    "logo": "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6968be971d65409963f20edb/45ad9b5d4_verspeaklogopure.png",
    "sameAs": [
      "https://www.linkedin.com/company/verspeak",
      "https://twitter.com/verspeak"
    ],
    "contactPoint": {
      "@type": "ContactPoint",
      "contactType": "Customer Service",
      "email": "info@verspeak.io"
    },
    "areaServed": "Worldwide",
    "serviceType": ["Simultaneous Interpretation", "Remote Interpretation", "Conference Translation"]
  };

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <SEO 
        title="VERSPEAK - Professional Live Interpretation Platform | RSI Solutions"
        description="Leading RSI platform for simultaneous interpretation. Remote, online, hybrid and offline event translation solutions. Professional interpreters worldwide."
        keywords="simultaneous interpretation, RSI platform, remote interpretation, conference translation, multilingual events, live translation, professional interpreters, simultaneous translation, event interpretation"
        structuredData={structuredData}
        canonical="https://verspeak.com"
      />
      <SEOEnhancements />
      <ServicesSchema />
      <FAQSchema />
      <ProductSchema />
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <CaseStudiesSection />
      <QuizSection />
      <BlogCardsSection />
      <FAQSection />
    </div>
  );
}
