import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { getTranslation } from "@/components/localization";

export default function MarqueeSection() {
  const [language, setLanguage] = useState("en");

  useEffect(() => {
    const handleLanguageChange = (e) => {
      setLanguage(e.detail);
    };
    window.addEventListener("languageChange", handleLanguageChange);
    return () => window.removeEventListener("languageChange", handleLanguageChange);
  }, []);

  const getMarqueeText = () => {
    const textMap = {
      en: "Nothing is lost in interpretation",
      ru: "Ничего не теряется в переводе",
      es: "Nada se pierde en la interpretación",
      fr: "Rien ne se perd dans l'interprétation",
      de: "Nichts geht in der Interpretation verloren",
      zh: "在翻译中不会丧失任何东西",
      ar: "لا يضيع شيء في الترجمة"
    };
    return textMap[language] || textMap.en;
  };
  const text = getMarqueeText();
  const repeatCount = 10;
  
  return (
    <section className="py-8 bg-gradient-to-r from-violet-900 via-purple-800 to-violet-900 overflow-hidden">
      <div className="relative">
        <motion.div
          animate={{ x: [0, -2000] }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 30,
              ease: "linear",
            },
          }}
          className="flex whitespace-nowrap"
        >
          {Array(repeatCount).fill(text).map((t, i) => (
            <span
              key={i}
              className="text-white text-2xl sm:text-3xl font-bold mx-8 tracking-wide"
            >
              {t}
              <span className="text-orange-400 mx-4">•</span>
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}