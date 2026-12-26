import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Layers, Users, Globe, Smartphone, ArrowRight, Calculator } from "lucide-react";
import { getTranslation } from "@/components/localization";

export default function HybridEvents() {
  const [language, setLanguage] = useState(() => localStorage.getItem('selectedLanguage') || "en");

  useEffect(() => {
    const handleLanguageChange = (e) => {
      setLanguage(e.detail);
    };
    window.addEventListener("languageChange", handleLanguageChange);
    return () => window.removeEventListener("languageChange", handleLanguageChange);
  }, []);
  const solutions = [
    {
      titleKey: "classicalInterp",
      descriptionKey: "classicalInterpDesc",
      image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6968be971d65409963f20edb/f8c81d03d_image.png",
    },
    {
      titleKey: "mobileApp",
      descriptionKey: "mobileAppDesc",
      image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6968be971d65409963f20edb/a234fad87_image.png",
    },
    {
      titleKey: "rsi",
      descriptionKey: "rsiDesc",
      image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6968be971d65409963f20edb/91cdae6a7_image.png",
    },
  ];

  const appFeatures = [
    { icon: "🌍", titleKey: "connection", descriptionKey: "connectionDesc" },
    { icon: "🔑", titleKey: "easyLogin", descriptionKey: "easyLoginDesc" },
    { icon: "👥", titleKey: "moreListeners", descriptionKey: "moreListenersDesc" },
    { icon: "🛡️", titleKey: "safety", descriptionKey: "safetyDesc" },
  ];

  const rsiSteps = [
    { number: "1", titleKey: "speaker", descriptionKey: "speakerDesc", icon: "🎤" },
    { number: "2", titleKey: "interpreter", descriptionKey: "interpreterDesc", icon: "🎧" },
    { number: "3", titleKey: "listeners", descriptionKey: "listenersDesc", icon: "📱" },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('https://static.tildacdn.com/tild3432-6261-4639-b639-636231663132/hybrid_wide.jpg')",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/80 via-purple-900/80 to-violet-800/80" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <p className="text-white/80 text-sm tracking-widest">{language === "ru" ? "ГИБРИДНЫЕ МЕРОПРИЯТИЯ" : getTranslation(language, "servicesHybrid")}</p>
             <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white">
               {getTranslation(language, "hybridEventsTitle")}
             </h1>
             <p className="text-xl text-white/90">
               {getTranslation(language, "hybridEventsSub")}
              </p>
             </motion.div>
             <button
               onClick={() => {
                 console.log('Button clicked');
                 const element = document.getElementById('solutions');
                 console.log('Element found:', element);
                 if (element) {
                   element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                 }
               }}
               className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-full font-semibold transition-colors inline-block"
             >
               {getTranslation(language, "solutions")}
             </button>
             </div>
             </section>

      {/* Dialogue Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gray-900 rounded-3xl p-8 sm:p-12"
          >
            <div className="space-y-6">
               <div>
                 <p className="text-orange-400 font-semibold mb-2">{getTranslation(language, "eventTeam")}</p>
                 <p className="text-white text-lg">
                   {getTranslation(language, "eventTeamQuestion")}
                 </p>
               </div>
               <div>
                 <p className="text-violet-400 font-semibold mb-2">VERSPEAK:</p>
                 <p className="text-white text-lg">
                   {getTranslation(language, "classicalEquipment")}
                 </p>
               </div>
             </div>
          </motion.div>
        </div>
      </section>

      {/* Solutions Section */}
      <section id="solutions" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="text-3xl sm:text-4xl font-bold text-center mb-16"
           >
             {getTranslation(language, "solutions")}
           </motion.h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {solutions.map((solution, index) => (
              <motion.div
                key={solution.titleKey}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <img src={solution.image} alt={solution.titleKey} className="w-full h-48 object-cover rounded-lg mb-6" />
                <h3 className="text-xl font-bold mb-4">{getTranslation(language, solution.titleKey)}</h3>
                <p className="text-gray-600 leading-relaxed">{getTranslation(language, solution.descriptionKey)}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* App Features */}
      <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="text-3xl sm:text-4xl font-bold text-center mb-16"
           >
             {getTranslation(language, "ourVerspeakApp")}
           </motion.h2>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div>
                <p className="text-orange-500 font-bold text-lg mb-4">{getTranslation(language, "appForListeners")}</p>
                <p className="text-gray-600 leading-relaxed mb-6">
                  {getTranslation(language, "appDescription")}
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center justify-center gap-6"
            >
              <img 
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6968be971d65409963f20edb/bc9c04097_mascotverspeak10.png"
                alt="VERSPEAK Mascot"
                className="w-48 h-auto"
              />
              <img 
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6968be971d65409963f20edb/7f2f311a5_image.png"
                alt="VERSPEAK App"
                className="w-64 h-auto"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Reasons to Choose App */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <div className="bg-red-600 inline-block px-8 py-4 mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-white">
                {getTranslation(language, "reasonsToChooseApp")}
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-12">
              {appFeatures.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex gap-6"
                >
                  <div className="text-4xl flex-shrink-0">{feature.icon}</div>
                    <div>
                      <h3 className="text-xl font-bold mb-2">{getTranslation(language, feature.titleKey)}</h3>
                      <p className="text-gray-600 leading-relaxed">{getTranslation(language, feature.descriptionKey)}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* RSI Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="text-3xl sm:text-4xl font-bold mb-16 text-center"
           >
             {getTranslation(language, "remoteSI")}
           </motion.h2>

          <div className="grid md:grid-cols-2 gap-12 items-start mb-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-xl text-gray-600 leading-relaxed mb-12">
                {getTranslation(language, "rsiIntro")}
              </p>

              <div className="space-y-6">
                {rsiSteps.map((step) => (
                  <motion.div
                    key={step.number}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="flex gap-6"
                  >
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-gradient-to-br from-violet-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                        {step.number}
                      </div>
                    </div>
                    <div>
                      <h3 className="text-lg font-bold mb-2">{getTranslation(language, step.titleKey)}</h3>
                      <p className="text-gray-600 text-sm leading-relaxed">{getTranslation(language, step.descriptionKey)}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center justify-center"
            >
              <img 
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6968be971d65409963f20edb/3d771d9c6_image.png"
                alt="RSI Workflow"
                className="w-full h-auto"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-violet-900 via-purple-800 to-indigo-900">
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