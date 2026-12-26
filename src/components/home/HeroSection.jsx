import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Headphones, Smartphone, Send } from "lucide-react";
import ScrambleText from "@/components/ScrambleText";
import { getTranslation } from "@/components/localization";
import MarqueeSection from "./MarqueeSection";
import QuickContactForm from "@/components/QuickContactForm";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";

export default function HeroSection() {
  const [language, setLanguage] = useState(() => localStorage.getItem('selectedLanguage') || "en");
  const [isContactFormOpen, setIsContactFormOpen] = useState(false);

  useEffect(() => {
    const handleLanguageChange = (e) => {
      setLanguage(e.detail);
    };
    window.addEventListener("languageChange", handleLanguageChange);
    return () => window.removeEventListener("languageChange", handleLanguageChange);
  }, []);
  return (
    <section className="relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-violet-900 via-purple-800 to-indigo-900">
        {/* Decorative shapes */}
        <div className="absolute top-0 right-0 w-1/2 h-full">
          <div className="absolute top-20 right-0 w-96 h-96 bg-violet-600/30 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-40 w-64 h-64 bg-indigo-500/30 rounded-full blur-3xl" />
        </div>
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-violet-950/50 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20 min-h-screen flex items-center">
        <div className="grid lg:grid-cols-2 gap-12 items-center w-full">
          {/* Left Content */}
          <div className="text-white space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
               <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6 h-[14rem] sm:h-[11rem] lg:h-[12rem] flex items-center">
                 <ScrambleText text={getTranslation(language, 'heroTitle')} speed={40} />
               </h1>
              <p className="text-lg text-white/90 mb-6 max-w-lg">
                <strong>{getTranslation(language, 'heroProfessionalSimultaneous')}</strong> {getTranslation(language, 'heroPlatformText')}. {getTranslation(language, 'heroSubtitle')}
              </p>

              <p className="text-base text-white/80 mb-6 max-w-lg leading-relaxed">
                VERSPEAK {getTranslation(language, 'heroDelivers')} <strong>{getTranslation(language, 'heroCloudBased')}</strong> {getTranslation(language, 'heroEnablingText')}. {getTranslation(language, 'heroOur')} <strong>{getTranslation(language, 'heroRemoteSimultaneous')}</strong> {getTranslation(language, 'heroSolutionText')}.
              </p>

              <ul className="space-y-3 text-white/80 mb-8">
                <li className="flex items-start gap-2">
                  <span className="text-orange-400 text-xl mt-0.5">✓</span>
                  <span>{getTranslation(language, 'heroBullet1')}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-400 text-xl mt-0.5">✓</span>
                  <span>{getTranslation(language, 'heroBullet2')}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-400 text-xl mt-0.5">✓</span>
                  <span>{getTranslation(language, 'heroBullet3')}</span>
                </li>
              </ul>

              <div className="flex flex-row gap-2 sm:gap-4 mb-4 justify-start">
                <motion.div
                   whileHover={{ scale: 1.05 }}
                   whileTap={{ scale: 0.95 }}
                 >
                   <a 
                      href="#solutions"
                      className="bg-white text-purple-600 hover:bg-white/90 px-4 sm:px-8 py-3 sm:py-6 text-sm sm:text-lg font-semibold rounded-lg shadow-xl whitespace-nowrap inline-flex items-center h-14"
                    >
                      {getTranslation(language, 'heroCtaSecondary')}
                    </a>
                 </motion.div>
                <motion.div
                   whileHover={{ scale: 1.05 }}
                   whileTap={{ scale: 0.95 }}
                 >
                   <Button 
                     onClick={() => setIsContactFormOpen(true)}
                     className="bg-purple-600 text-white hover:bg-purple-700 px-4 sm:px-8 py-3 sm:py-6 text-sm sm:text-lg font-semibold rounded-lg shadow-xl gap-2 whitespace-nowrap h-14"
                   >
                     <Send className="w-4 h-4 sm:w-5 sm:h-5" />
                     {getTranslation(language, 'heroCta')}
                   </Button>
                 </motion.div>
              </div>

              <QuickContactForm 
                isOpen={isContactFormOpen}
                onClose={() => setIsContactFormOpen(false)}
              />

              {getTranslation(language, 'heroMicrocopy') && (
                <p className="text-sm text-white/60 italic">
                  {getTranslation(language, 'heroMicrocopy')}
                </p>
              )}
            </motion.div>
          </div>

          {/* Right Content - Character and Phones */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative hidden lg:flex items-center justify-center"
          >
            {/* Character */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute left-0 bottom-0 z-10"
            >
              <img 
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6968be971d65409963f20edb/bc9c04097_mascotverspeak10.png"
                alt="VERSPEAK mascot - simultaneous interpretation for multilingual events"
                className="h-80 w-auto"
                loading="lazy"
              />
              </motion.div>

              {/* Phones */}
              <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity, delay: 0.5 }}
              className="ml-32"
              >
              <img 
                src="https://optim.tildacdn.com/tild3831-3634-4337-b932-343464363233/-/resize/846x/-/format/webp/__-38.png.webp"
                alt="VERSPEAK mobile app for live interpretation - simultaneous translation platform"
                className="h-96 w-auto"
                loading="lazy"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
      <MarqueeSection />
    </section>
  );
}