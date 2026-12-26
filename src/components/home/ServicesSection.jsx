import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Monitor, Globe, Layers, Settings, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import ScrambleText from "@/components/ScrambleText";
import { getTranslation } from "@/components/localization";

export default function ServicesSection() {
  const [language, setLanguage] = useState(() => localStorage.getItem('selectedLanguage') || "en");

  useEffect(() => {
    const handleLanguageChange = (e) => {
      setLanguage(e.detail);
    };
    window.addEventListener("languageChange", handleLanguageChange);
    return () => window.removeEventListener("languageChange", handleLanguageChange);
  }, []);

  const services = [
    {
      icon: Globe,
      titleKey: "servicesOffline",
      descKey: "servicesOfflineDesc",
      color: "from-violet-600 to-purple-700",
      delay: 0,
      link: "OfflineEvents",
      bgImage: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800&q=80",
    },
    {
      icon: Monitor,
      titleKey: "servicesOnline",
      descKey: "servicesOnlineDesc",
      color: "from-indigo-600 to-violet-700",
      delay: 0.1,
      link: "OnlineEvents",
      bgImage: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=800&q=80",
    },
    {
      icon: Layers,
      titleKey: "servicesHybrid",
      descKey: "servicesHybridDesc",
      color: "from-purple-600 to-pink-600",
      delay: 0.2,
      link: "HybridEvents",
      bgImage: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80",
    },
    {
      icon: Settings,
      titleKey: "servicesIntegration",
      descKey: "servicesIntegrationDesc",
      color: "from-pink-600 to-rose-600",
      delay: 0.3,
      link: null,
      bgImage: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&q=80",
    },
  ];
  return (
    <section id="solutions" className="py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-purple-600 text-center mb-12">
         {getTranslation(language, 'solutions')}
        </h2>
        <div className="text-center mb-12">
          <p className="text-xl text-gray-600 leading-relaxed mb-2">
            <span className="font-bold text-gray-900">{language === "ru" ? "VERSPEAK" : "VERSPEAK"}</span> {getTranslation(language, 'aboutIsAgency')}
          </p>
          <p className="text-xl text-gray-600 leading-relaxed">
            {getTranslation(language, 'aboutProvide')}
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
             <motion.div
              key={service.titleKey}
              initial={{ opacity: 0, y: 60, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: service.delay, ease: "easeOut" }}
            >
              {service.link ? (
                <Link 
                  to={createPageUrl(service.link)}
                  className="block bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 h-full cursor-pointer group"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      src={service.bgImage} 
                      alt={`${getTranslation(language, service.titleKey)} - professional simultaneous interpretation service`}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    <img 
                      src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6968be971d65409963f20edb/45ad9b5d4_verspeaklogopure.png"
                      alt="VERSPEAK"
                      className="absolute bottom-4 left-4 w-16 h-16 object-contain drop-shadow-lg"
                    />
                  </div>
                  
                  <div className="p-8">
                   <h3 className="text-2xl font-bold text-gray-900 mb-4">
                     {getTranslation(language, service.titleKey)}
                   </h3>

                   <p className="text-gray-600 mb-6 leading-relaxed">
                     {getTranslation(language, service.descKey)}
                   </p>

                   <span className="inline-flex items-center gap-2 text-violet-600 hover:text-violet-700 font-semibold transition-colors">
                     {getTranslation(language, 'learnMore')}
                     <ArrowRight className="w-4 h-4" />
                   </span>
                  </div>
                  </Link>
                  ) : (
                  <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 h-full group">
                  <div className="relative h-48 overflow-hidden">
                   <img 
                     src={service.bgImage} 
                     alt={getTranslation(language, service.titleKey)}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    <img 
                      src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6968be971d65409963f20edb/45ad9b5d4_verspeaklogopure.png"
                      alt="VERSPEAK"
                      className="absolute bottom-4 left-4 w-16 h-16 object-contain drop-shadow-lg"
                    />
                  </div>
                  
                  <div className="p-8">
                   <h3 className="text-2xl font-bold text-gray-900 mb-4">
                     {getTranslation(language, service.titleKey)}
                   </h3>

                   <p className="text-gray-600 mb-6 leading-relaxed">
                     {getTranslation(language, service.descKey)}
                   </p>

                   <button className="inline-flex items-center gap-2 text-violet-600 hover:text-violet-700 font-semibold transition-colors">
                     {getTranslation(language, 'learnMore')}
                     <ArrowRight className="w-4 h-4" />
                   </button>
                  </div>
                  </div>
                  )}
                  </motion.div>
                  ))}
                  </div>
                  </div>
                  </section>
                  );
                  }