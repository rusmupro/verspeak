import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { getTranslation } from "@/components/localization";

export default function BenefitsSection() {
  const [language, setLanguage] = useState("en");

  useEffect(() => {
    const handleLanguageChange = (e) => {
      setLanguage(e.detail);
    };
    window.addEventListener("languageChange", handleLanguageChange);
    return () => window.removeEventListener("languageChange", handleLanguageChange);
  }, []);

  const benefits = [
    {
      icon: "https://static.tildacdn.com/tild6131-3861-4131-a336-383166386230/circle.svg",
      titleKey: "benefitQuick",
      descKey: "benefitQuickDesc",
    },
    {
      icon: "https://static.tildacdn.com/tild6437-3838-4738-b362-343030653037/circle.svg",
      titleKey: "benefitAudio",
      descKey: "benefitAudioDesc",
    },
    {
      icon: "https://static.tildacdn.com/tild6264-3930-4532-b462-376462636463/circle.svg",
      titleKey: "benefitLogistics",
      descKey: "benefitLogisticsDesc",
    },
    {
      icon: "https://static.tildacdn.com/tild3430-3266-4165-a435-333163373337/circle.svg",
      titleKey: "benefitFree",
      descKey: "benefitFreeDesc",
    },
  ];
  return (
    <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 max-w-4xl mx-auto leading-tight">
            {getTranslation(language, 'benefitsTitle')}
          </h2>
        </motion.div>
        
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.titleKey}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="flex gap-6 items-start"
            >
              <div className="flex-shrink-0 w-16 h-16">
                <img src={benefit.icon} alt={getTranslation(language, benefit.titleKey)} className="w-full h-full" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {getTranslation(language, benefit.titleKey)}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {getTranslation(language, benefit.descKey)}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}