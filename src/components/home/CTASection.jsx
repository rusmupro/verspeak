import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Calculator } from "lucide-react";

export default function CTASection() {
  const [language, setLanguage] = useState("en");

  useEffect(() => {
    const handleLanguageChange = (e) => {
      setLanguage(e.detail);
    };
    window.addEventListener('languageChange', handleLanguageChange);
    return () => window.removeEventListener('languageChange', handleLanguageChange);
  }, []);

  const scrollToQuiz = () => {
    const quizSection = document.getElementById('quiz');
    if (quizSection) {
      quizSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const getText = () => {
    if (language === 'ru') {
      return {
        description: "МЫ ВСЕГДА ГОТОВЫ ПРОКОНСУЛЬТИРОВАТЬ ВАС ПО ЛЮБЫМ ВОПРОСАМ И РЕКОМЕНДОВАТЬ ЛУЧШЕЕ РЕШЕНИЕ.",
        button: "ДАВАЙТЕ ПОСЧИТАЕМ СТОИМОСТЬ ПЕРЕВОДА ВАШЕГО МЕРОПРИЯТИЯ!"
      };
    }
    return {
      description: "We are always ready to consult you on any questions and recommend the best solution.",
      button: "Let's calculate the cost of interpreting your event!"
    };
  };

  const text = getText();

  return (
    <section className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-violet-900 via-purple-800 to-indigo-900 rounded-3xl p-12 sm:p-16 relative overflow-hidden"
        >
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-violet-500/30 rounded-full blur-3xl" />
          
          <div className="relative z-10">
            <h2 className="text-purple-600 text-3xl md:text-4xl font-bold mb-6">
              {language === 'ru' ? "Получите коммерческое предложение" : "Get a commercial proposal"}
            </h2>
            <p className="text-white/80 text-lg mb-6 max-w-2xl mx-auto">
              {text.description}
            </p>
            
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button 
                onClick={scrollToQuiz}
                className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-6 text-lg font-semibold rounded-xl shadow-xl shadow-orange-500/30 inline-flex items-center gap-3"
              >
                <Calculator className="w-5 h-5" />
                {text.button}
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}