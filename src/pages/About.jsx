import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Users, Clock, Zap, Globe, Headphones, Calendar, Building2, MessageSquare, CheckCircle2 } from "lucide-react";
import { getTranslation } from "@/components/localization";

export default function About() {
  const [language, setLanguage] = useState("en");

  useEffect(() => {
    const handleLanguageChange = (e) => {
      setLanguage(e.detail);
    };
    window.addEventListener("languageChange", handleLanguageChange);
    return () => window.removeEventListener("languageChange", handleLanguageChange);
  }, []);

  const stats = [
    {
      icon: <Clock className="w-8 h-8" />,
      ru: "Сервис работает с 2017 года",
      en: "Service operating since 2017"
    },
    {
      icon: <Users className="w-8 h-8" />,
      ru: "4 500+ живых синхронных переводчиков",
      en: "4,500+ live simultaneous interpreters"
    },
    {
      icon: <Calendar className="w-8 h-8" />,
      ru: "16 500+ проведённых мероприятий",
      en: "16,500+ conducted events"
    },
    {
      icon: <Headphones className="w-8 h-8" />,
      ru: "1 000+ корпоративных клиентов",
      en: "1,000+ corporate clients"
    },
    {
      icon: <Building2 className="w-8 h-8" />,
      ru: "До 50 000 участников на одном мероприятии",
      en: "Up to 50,000 participants in one event"
    },
    {
      icon: <Globe className="w-8 h-8" />,
      ru: "3 формата: онлайн, офлайн и гибридные события",
      en: "3 formats: online, offline, and hybrid events"
    },
    {
      icon: <MessageSquare className="w-8 h-8" />,
      ru: "100+ поддерживаемых языков и языковых комбинаций",
      en: "100+ supported languages and language combinations"
    },
    {
      icon: <Zap className="w-8 h-8" />,
      ru: "10 минут на развёртывание решения для нового мероприятия",
      en: "10 minutes to deploy a solution for a new event"
    },
    {
      icon: <CheckCircle2 className="w-8 h-8" />,
      ru: "24/7 поддержка мероприятий по разным часовым поясам",
      en: "24/7 event support across different time zones"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-purple-600 to-purple-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              {language === "ru" ? "О компании" : "About Us"}
            </h1>
            <p className="text-xl text-purple-100 max-w-2xl mx-auto">
              {language === "ru"
                ? "Ведущее технологическое решение для многоязычных мероприятий по всему миру"
                : "Leading technological solution for multilingual events worldwide"}
            </p>
          </motion.div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left side - text content */}
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                {language === "ru" 
                  ? "Наш инновационный технологический продукт — облачная система синхронного онлайн-перевода VERSPEAK" 
                  : "Our innovative technological product is a cloud-based simultaneous online interpretation system named VERSPEAK"}
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                {language === "ru"
                  ? "Экономия до 90% вашего времени на организацию любого типа мероприятий."
                  : "Up to 90% saving your time for organizing any type of event."}
              </p>

              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                    1
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {language === "ru" ? "Спикер" : "Speaker"}
                    </h3>
                    <p className="text-gray-600">
                      {language === "ru"
                        ? "Аудио и видео сигналы транслируются через интернет-каналы в кабину переводчика."
                        : "Audio and video signals are broadcasted via internet channels to interpreters' booth."}
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                    2
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {language === "ru" ? "Переводчик" : "Interpreter"}
                    </h3>
                    <p className="text-gray-600">
                      {language === "ru"
                        ? "Переводчики могут работать удаленно из дома или офиса, расположенного где угодно в мире."
                        : "Interpreters can work remotely from home or office located anywhere in the world."}
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                    3
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {language === "ru" ? "Слушатели" : "Listeners"}
                    </h3>
                    <p className="text-gray-600">
                      {language === "ru"
                        ? "Перевод передается в приложение на смартфонах или планшетах, а также на веб-страницу браузера на ПК и ноутбуках."
                        : "Interpretation is transferred to the application on smartphones or tablets and to a browser web-page on PC and laptops."}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right side - illustration */}
            <div className="relative">
              <img
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6968be971d65409963f20edb/3d771d9c6_image.png"
                alt="VERSPEAK Platform - Virtual interpreter's booth and Listener's mobile application"
                className="w-full h-auto rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-lg p-8 shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="text-purple-600 mb-4">
                  {stat.icon}
                </div>
                <p className="text-gray-800 font-semibold text-lg leading-relaxed">
                  {language === "ru" ? stat.ru : stat.en}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}