import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Calculator } from "lucide-react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { getTranslation } from "@/components/localization";

export default function OnlineEvents() {
  const [language, setLanguage] = useState(() => localStorage.getItem('selectedLanguage') || "en");

  useEffect(() => {
    const handleLanguageChange = (e) => {
      setLanguage(e.detail);
    };
    window.addEventListener('languageChange', handleLanguageChange);
    return () => window.removeEventListener('languageChange', handleLanguageChange);
  }, []);
  const rsiSteps = [
    { number: "1", titleKey: "speaker", descriptionKey: "speakerDesc", icon: "🎥" },
    { number: "2", titleKey: "interpreter", descriptionKey: "interpreterDesc", icon: "🎧" },
    { number: "3", titleKey: "listeners", descriptionKey: "listenersDesc", icon: "👥" },
  ];

  const reasons = [
    {
      titleKey: "relayFunction",
      descriptionKey: "relayFunctionDesc",
      image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6968be971d65409963f20edb/70a33172d_image.png"
    },
    {
      titleKey: "autofloor",
      descriptionKey: "autofloorDesc",
      image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6968be971d65409963f20edb/a02b34d14_image.png"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=1920&q=80')",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-gray-900/80 via-gray-800/70 to-gray-900/80" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-white/80 text-sm tracking-widest mb-4">{language === "ru" ? "ОНЛАЙН СОБЫТИЯ" : getTranslation(language, "servicesOnline")}</p>
             <div className="bg-red-600 inline-block px-6 py-4 mb-6">
               <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
                   {getTranslation(language, "onlineEventsTitle")}
                 </h1>
               </div>
               <p className="text-xl text-white/90 max-w-2xl">
                 {getTranslation(language, "onlineEventsSub")}
               </p>
          </motion.div>
        </div>
      </section>

      {/* RSI Description Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-6">
                 {getTranslation(language, "remoteSimultaneous")}
               </h2>
               <div className="space-y-4 text-gray-600 leading-relaxed">
                   <p>
                     {getTranslation(language, "verspeakCloudPlatform")}
                   </p>
                   <p>
                     {getTranslation(language, "verspeakCompatible")}
                   </p>
                   <p>
                     {getTranslation(language, "listenerAppOrBrowser")}
                   </p>
                   <p>
                     {getTranslation(language, "noPaidZoom")}
                   </p>
                   <p className="font-semibold text-gray-900">
                     {getTranslation(language, "interpretationAnyLanguage")}
                   </p>
                 </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img 
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6968be971d65409963f20edb/e70fb86b5_image.png"
                alt="Remote Interpretation Interface"
                className="w-full rounded-2xl shadow-xl"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* RSI Process */}
      <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="text-center mb-16"
           >
             <h2 className="text-3xl sm:text-4xl font-bold mb-4">{getTranslation(language, "remoteSimultaneous")}</h2>
             <p className="text-xl text-gray-600">{getTranslation(language, "rsiScheme")}</p>
           </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {rsiSteps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="relative"
              >
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                    {step.number}
                  </div>
                  <div className="text-5xl mb-4">{step.icon}</div>
                   <h3 className="text-xl font-bold mb-3">{getTranslation(language, step.titleKey)}</h3>
                    <p className="text-gray-600">{getTranslation(language, step.descriptionKey)}</p>
                </div>
                {index < rsiSteps.length - 1 && (
                  <div className="hidden md:block absolute top-8 -right-4 text-purple-300">
                    <ArrowRight className="w-8 h-8" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Reasons to Choose */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="text-3xl sm:text-4xl font-bold text-center mb-16"
           >
             {getTranslation(language, "reasonsChoose")}
           </motion.h2>

          <div className="space-y-16">
            {reasons.map((reason, index) => (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`grid md:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'md:flex-row-reverse' : ''}`}
              >
                <div className={index % 2 === 1 ? 'md:order-2' : ''}>
                   <h3 className="text-2xl font-bold mb-4">{getTranslation(language, reason.titleKey)}</h3>
                   <p className="text-gray-600 leading-relaxed">{getTranslation(language, reason.descriptionKey)}</p>
                 </div>
                <div className={index % 2 === 1 ? 'md:order-1' : ''}>
                  <img 
                    src={reason.image}
                    alt={reason.title}
                    className="w-full rounded-xl shadow-lg"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-indigo-900 via-purple-800 to-violet-900">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              {getTranslation(language, "itsYourEvent")}
            </h2>
            <p className="text-white/90 text-lg mb-8">
              {getTranslation(language, "alwaysReady")}
            </p>
            <Link to={createPageUrl("Home") + "#quiz"}>
              <Button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-6 text-lg font-semibold rounded-xl inline-flex items-center gap-3">
                <Calculator className="w-5 h-5" />
                {getTranslation(language, "calculateCost")}
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}