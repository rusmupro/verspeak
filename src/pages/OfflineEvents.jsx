import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Calculator } from "lucide-react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { getTranslation } from "@/components/localization";

export default function OfflineEvents() {
  const [language, setLanguage] = useState(() => localStorage.getItem('selectedLanguage') || "en");

  useEffect(() => {
    const handleLanguageChange = (e) => {
      setLanguage(e.detail);
    };
    window.addEventListener('languageChange', handleLanguageChange);
    return () => window.removeEventListener('languageChange', handleLanguageChange);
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



  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('https://static.tildacdn.com/tild3934-6536-4238-b139-303365633563/__-43.png')",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-900/80 via-teal-900/70 to-blue-900/80" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-white/80 text-sm tracking-widest mb-4">{language === "ru" ? "ОФЛАЙН СОБЫТИЯ" : getTranslation(language, "solutions")}</p>
            <div className="bg-red-600 inline-block px-6 py-4 mb-6">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
                {getTranslation(language, "offlineEventsTitle")}
              </h1>
            </div>
            <p className="text-xl text-white/90 max-w-2xl">
              {getTranslation(language, "offlineEventsSub")}
            </p>
          </motion.div>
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
                    {getTranslation(language, "onlineEventQuestion")}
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
      <section className="py-24 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="text-3xl sm:text-4xl font-bold text-center mb-16 text-white"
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
                <h3 className="text-xl font-bold mb-4 text-white">{getTranslation(language, solution.titleKey)}</h3>
                <p className="text-gray-300 leading-relaxed">{getTranslation(language, solution.descriptionKey)}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* App Features Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid md:grid-cols-2 gap-12 items-center"
          >
            <div>
              <p className="text-orange-500 font-bold text-lg mb-4">{getTranslation(language, "offlineAlternative")}</p>
              <p className="text-gray-600 leading-relaxed mb-6">
                {getTranslation(language, "offlineAppDesc")}
              </p>
            </div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center justify-center"
            >
              <img 
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6968be971d65409963f20edb/176e368eb_4bdc904f-dcda-455f-bab1-3f93e346be71.png"
                alt="VERSPEAK App and Listener"
                className="w-full max-w-md h-auto"
              />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* RSI Section */}
      <section className="py-24 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-5xl font-bold mb-16 text-white"
          >
            {getTranslation(language, "remoteSimultaneous")}
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-gray-300 mb-6 leading-relaxed">
                {getTranslation(language, "verspeakCloudPlatform")}
              </p>
              <p className="text-gray-300 mb-6 leading-relaxed">
                {getTranslation(language, "onlyOneComputer")}
              </p>
              <p className="text-orange-400 font-semibold">
                {getTranslation(language, "perfectOfflineSolution")}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center justify-center"
            >
              <img 
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6968be971d65409963f20edb/dc59fb623_image.png"
                alt="RSI Process"
                className="w-full max-w-2xl rounded-lg"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-teal-900 via-cyan-800 to-blue-900">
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