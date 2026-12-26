import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Calendar, Clock, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { getTranslation } from "@/components/localization";
import ScrambleText from "@/components/ScrambleText";
import { getArticleSlug } from "@/components/utils/slugs";

export default function BlogCardsSection() {
  const [language, setLanguage] = useState(() => localStorage.getItem('selectedLanguage') || "en");

  useEffect(() => {
    const handleLanguageChange = (e) => setLanguage(e.detail);
    window.addEventListener("languageChange", handleLanguageChange);
    return () => window.removeEventListener("languageChange", handleLanguageChange);
  }, []);

  const articlesData = {
    en: [
      { 
        title: "How to Choose a Simultaneous Interpretation Platform", 
        excerpt: "Complete guide to choosing an RSI platform for your event.", 
        category: "Guides", 
        date: "2025-01-15", 
        readTime: "8 min", 
        image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80"
      },
      { 
        title: "Benefits of Remote Simultaneous Interpretation (RSI)", 
        excerpt: "Learn about the benefits of RSI for international conferences.", 
        category: "Technologies", 
        date: "2025-01-10", 
        readTime: "6 min", 
        image: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=800&q=80"
      },
      { 
        title: "Simultaneous Interpretation at Hybrid Events", 
        excerpt: "Features of organizing interpretation for hybrid events.", 
        category: "Case Studies", 
        date: "2025-01-05", 
        readTime: "7 min", 
        image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800&q=80"
      },
      { 
        title: "10 Tips for International Conference Organizers", 
        excerpt: "Practical recommendations for organizing simultaneous interpretation.", 
        category: "Guides", 
        date: "2025-01-08", 
        readTime: "10 min", 
        image: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&q=80"
      },
      { 
        title: "Live Interpretation vs AI Translation: Pros and Cons", 
        excerpt: "Comprehensive comparison of human interpreters and AI translation technologies.", 
        category: "Technologies", 
        date: "2025-01-02", 
        readTime: "9 min", 
        image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&q=80"
      },
      { 
        title: "Simultaneous vs Consecutive Interpretation: Key Differences", 
        excerpt: "Understanding the differences between simultaneous and consecutive interpretation modes.", 
        category: "Guides", 
        date: "2024-12-28", 
        readTime: "7 min", 
        image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80"
      },
      { 
        title: "Case Study: EXPO-2020 Dubai and VERSPEAK Platform", 
        excerpt: "Success story of implementing VERSPEAK RSI platform.", 
        category: "Case Studies", 
        date: "2024-12-22", 
        readTime: "12 min", 
        image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=800&q=80"
      }
    ],
    ru: [
      { 
        title: "Как выбрать платформу для синхронного перевода", 
        excerpt: "Полное руководство по выбору RSI platform для вашего мероприятия.", 
        category: "Руководства", 
        date: "2025-01-15", 
        readTime: "8 мин", 
        image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80"
      },
      { 
        title: "Преимущества удаленного синхронного перевода (RSI)", 
        excerpt: "Узнайте о преимуществах RSI для международных конференций.", 
        category: "Технологии", 
        date: "2025-01-10", 
        readTime: "6 мин", 
        image: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=800&q=80"
      },
      { 
        title: "Синхронный перевод на гибридных мероприятиях", 
        excerpt: "Особенности организации перевода для гибридных событий.", 
        category: "Кейсы", 
        date: "2025-01-05", 
        readTime: "7 мин", 
        image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800&q=80"
      },
      { 
        title: "10 советов для организаторов международных конференций", 
        excerpt: "Практические рекомендации по организации синхронного перевода.", 
        category: "Руководства", 
        date: "2025-01-08", 
        readTime: "10 мин", 
        image: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&q=80"
      },
      { 
        title: "Живой перевод vs ИИ-перевод: плюсы и минусы", 
        excerpt: "Подробное сравнение работы переводчиков-людей и технологий AI перевода.", 
        category: "Технологии", 
        date: "2025-01-02", 
        readTime: "9 мин", 
        image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&q=80"
      },
      { 
        title: "Синхронный vs последовательный перевод: ключевые отличия", 
        excerpt: "Разбираем различия между синхронным и последовательным режимами перевода.", 
        category: "Руководства", 
        date: "2024-12-28", 
        readTime: "7 мин", 
        image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80"
      },
      { 
        title: "Кейс: EXPO-2020 Dubai и платформа VERSPEAK", 
        excerpt: "История успешного внедрения RSI platform VERSPEAK.", 
        category: "Кейсы", 
        date: "2024-12-22", 
        readTime: "12 мин", 
        image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=800&q=80"
      }
    ],
    es: [
      { title: "Cómo elegir una plataforma de interpretación simultánea", excerpt: "Guía completa para elegir una plataforma RSI para tu evento.", category: "Guías", date: "2025-01-15", readTime: "8 min", image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80" },
      { title: "Beneficios de la interpretación simultánea remota (RSI)", excerpt: "Descubre los beneficios de RSI para conferencias internacionales.", category: "Tecnologías", date: "2025-01-10", readTime: "6 min", image: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=800&q=80" },
      { title: "Interpretación simultánea en eventos híbridos", excerpt: "Características de la organización de interpretación para eventos híbridos.", category: "Casos de estudio", date: "2025-01-05", readTime: "7 min", image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800&q=80" },
      { title: "10 consejos para organizadores de conferencias internacionales", excerpt: "Recomendaciones prácticas para organizar interpretación simultánea.", category: "Guías", date: "2025-01-08", readTime: "10 min", image: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&q=80" },
      { title: "Interpretación en vivo vs traducción de IA: pros y contras", excerpt: "Comparación exhaustiva de intérpretes humanos y tecnologías de traducción por IA.", category: "Tecnologías", date: "2025-01-02", readTime: "9 min", image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&q=80" },
      { title: "Interpretación simultánea vs consecutiva: diferencias clave", excerpt: "Entendiendo las diferencias entre interpretación simultánea y consecutiva.", category: "Guías", date: "2024-12-28", readTime: "7 min", image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80" },
      { title: "Caso de estudio: EXPO-2020 Dubai y plataforma VERSPEAK", excerpt: "Caso de éxito de implementación de plataforma RSI VERSPEAK.", category: "Casos de estudio", date: "2024-12-22", readTime: "12 min", image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=800&q=80" }
    ],
    fr: [
      { title: "Comment choisir une plateforme d'interprétation simultanée", excerpt: "Guide complet pour choisir une plateforme RSI pour votre événement.", category: "Guides", date: "2025-01-15", readTime: "8 min", image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80" },
      { title: "Avantages de l'interprétation simultanée à distance (RSI)", excerpt: "Découvrez les avantages de RSI pour les conférences internationales.", category: "Technologies", date: "2025-01-10", readTime: "6 min", image: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=800&q=80" },
      { title: "Interprétation simultanée aux événements hybrides", excerpt: "Caractéristiques de l'organisation de l'interprétation pour les événements hybrides.", category: "Études de cas", date: "2025-01-05", readTime: "7 min", image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800&q=80" },
      { title: "10 conseils pour les organisateurs de conférences internationales", excerpt: "Recommandations pratiques pour organiser l'interprétation simultanée.", category: "Guides", date: "2025-01-08", readTime: "10 min", image: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&q=80" },
      { title: "Interprétation en direct vs traduction par IA : avantages et inconvénients", excerpt: "Comparaison complète des interprètes humains et des technologies de traduction par IA.", category: "Technologies", date: "2025-01-02", readTime: "9 min", image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&q=80" },
      { title: "Interprétation simultanée vs interprétation consécutive : différences clés", excerpt: "Comprendre les différences entre l'interprétation simultanée et consécutive.", category: "Guides", date: "2024-12-28", readTime: "7 min", image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80" },
      { title: "Étude de cas : EXPO-2020 Dubaï et plateforme VERSPEAK", excerpt: "Succès de l'implémentation de la plateforme RSI VERSPEAK.", category: "Études de cas", date: "2024-12-22", readTime: "12 min", image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=800&q=80" }
    ],
    de: [
      { title: "So wählen Sie eine Simultanverdolmetschungsplattform", excerpt: "Umfassender Leitfaden zur Auswahl einer RSI-Plattform für Ihre Veranstaltung.", category: "Leitfäden", date: "2025-01-15", readTime: "8 Min", image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80" },
      { title: "Vorteile der Remote-Simultanverdolmetschung (RSI)", excerpt: "Erfahren Sie mehr über die Vorteile von RSI für internationale Konferenzen.", category: "Technologien", date: "2025-01-10", readTime: "6 Min", image: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=800&q=80" },
      { title: "Simultanverdolmetschung bei Hybrid-Events", excerpt: "Merkmale der Verdolmetschungsorganisation für Hybrid-Events.", category: "Fallstudien", date: "2025-01-05", readTime: "7 Min", image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800&q=80" },
      { title: "10 Tipps für Organisatoren internationaler Konferenzen", excerpt: "Praktische Empfehlungen zur Organisation von Simultanverdolmetschung.", category: "Leitfäden", date: "2025-01-08", readTime: "10 Min", image: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&q=80" },
      { title: "Live-Verdolmetschung vs. KI-Übersetzung: Vor- und Nachteile", excerpt: "Umfassender Vergleich von menschlichen Dolmetschern und KI-Übersetzungstechnologien.", category: "Technologien", date: "2025-01-02", readTime: "9 Min", image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&q=80" },
      { title: "Simultanverdolmetschung vs. Konsekutivverdolmetschung: Wichtige Unterschiede", excerpt: "Verstehen der Unterschiede zwischen Simultanverdolmetschung und Konsekutivverdolmetschung.", category: "Leitfäden", date: "2024-12-28", readTime: "7 Min", image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80" },
      { title: "Fallstudie: EXPO-2020 Dubai und VERSPEAK-Plattform", excerpt: "Erfolgreiches Implementierungsbeispiel der RSI-Plattform VERSPEAK.", category: "Fallstudien", date: "2024-12-22", readTime: "12 Min", image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=800&q=80" }
    ],
    zh: [
      { title: "如何选择同声传译平台", excerpt: "选择适合您活动的RSI平台的完整指南。", category: "指南", date: "2025-01-15", readTime: "8分钟", image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80" },
      { title: "远程同声传译(RSI)的优势", excerpt: "了解RSI对国际会议的优势。", category: "技术", date: "2025-01-10", readTime: "6分钟", image: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=800&q=80" },
      { title: "混合活动中的同声传译", excerpt: "混合活动同声传译组织的特点。", category: "案例研究", date: "2025-01-05", readTime: "7分钟", image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800&q=80" },
      { title: "国际会议组织者的10个建议", excerpt: "组织同声传译的实用建议。", category: "指南", date: "2025-01-08", readTime: "10分钟", image: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&q=80" },
      { title: "现场传译与人工智能翻译：优缺点", excerpt: "人类译者与人工智能翻译技术的全面比较。", category: "技术", date: "2025-01-02", readTime: "9分钟", image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&q=80" },
      { title: "同声传译与连续传译：主要区别", excerpt: "了解同声传译和连续传译之间的区别。", category: "指南", date: "2024-12-28", readTime: "7分钟", image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80" },
      { title: "案例研究：迪拜世博会与VERSPEAK平台", excerpt: "RSI平台VERSPEAK的成功实施案例。", category: "案例研究", date: "2024-12-22", readTime: "12分钟", image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=800&q=80" }
    ],
    ar: [
      { title: "كيفية اختيار منصة الترجمة الفورية", excerpt: "دليل شامل لاختيار منصة RSI لحدثك.", category: "أدلة", date: "2025-01-15", readTime: "8 دقائق", image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80" },
      { title: "فوائد الترجمة الفورية عن بعد (RSI)", excerpt: "تعرف على فوائد RSI للمؤتمرات الدولية.", category: "التقنيات", date: "2025-01-10", readTime: "6 دقائق", image: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=800&q=80" },
      { title: "الترجمة الفورية في الأحداث الهجينة", excerpt: "خصائص تنظيم الترجمة للأحداث الهجينة.", category: "دراسات الحالة", date: "2025-01-05", readTime: "7 دقائق", image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800&q=80" },
      { title: "10 نصائح لمنظمي المؤتمرات الدولية", excerpt: "توصيات عملية لتنظيم الترجمة الفورية.", category: "أدلة", date: "2025-01-08", readTime: "10 دقائق", image: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&q=80" },
      { title: "الترجمة المباشرة مقابل ترجمة الذكاء الاصطناعي: المميزات والعيوب", excerpt: "مقارنة شاملة بين المترجمين البشريين وتقنيات ترجمة الذكاء الاصطناعي.", category: "التقنيات", date: "2025-01-02", readTime: "9 دقائق", image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&q=80" },
      { title: "الترجمة الفورية مقابل الترجمة المتتالية: الفروقات الرئيسية", excerpt: "فهم الفروقات بين الترجمة الفورية والمتتالية.", category: "أدلة", date: "2024-12-28", readTime: "7 دقائق", image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80" },
      { title: "دراسة حالة: معرض دبي إكسبو 2020 ومنصة VERSPEAK", excerpt: "قصة نجاح تطبيق منصة RSI VERSPEAK.", category: "دراسات الحالة", date: "2024-12-22", readTime: "12 دقيقة", image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=800&q=80" }
    ]
  };

  const articles = articlesData[language] || articlesData.en;

  const scroll = (direction) => {
    const container = document.getElementById('blog-scroll');
    const scrollAmount = 400;
    if (container) {
      container.scrollBy({ left: direction === 'left' ? -scrollAmount : scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section id="blog" className="py-20 bg-gradient-to-b from-violet-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-purple-600 mb-4">
            <ScrambleText text={getTranslation(language, 'blogTitle')} speed={20} />
          </h2>
          <p className="text-xl text-gray-600">
            {getTranslation(language, 'blogSubtitle')}
          </p>
        </motion.div>

        <div className="relative">
          <button
            onClick={() => scroll('left')}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white/90 hover:bg-white p-3 rounded-full shadow-lg transition-all"
          >
            <ChevronLeft className="w-6 h-6 text-violet-600" />
          </button>

          <div
            id="blog-scroll"
            className="flex gap-6 overflow-x-auto scrollbar-hide scroll-smooth pb-4 px-12"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {articles.map((article, index) => (
              <Link
                key={index}
                to={createPageUrl("ArticleDetail") + `?slug=${getArticleSlug(language, index)}`}
                className="flex-shrink-0 w-80"
              >
                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all cursor-pointer group h-full"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4 bg-violet-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      {article.category}
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {new Date(article.date).toLocaleDateString(language === 'ru' ? 'ru-RU' : 'en-US')}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {article.readTime}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-violet-600 transition-colors line-clamp-2">
                      {article.title}
                    </h3>

                    <p className="text-gray-600 line-clamp-2">
                      {article.excerpt}
                    </p>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>

          <button
            onClick={() => scroll('right')}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white/90 hover:bg-white p-3 rounded-full shadow-lg transition-all"
          >
            <ChevronRight className="w-6 h-6 text-violet-600" />
          </button>
        </div>

        <div className="text-center mt-8">
          <Link
            to={createPageUrl("Blog")}
            className="inline-block px-8 py-3 bg-violet-600 hover:bg-violet-700 text-white font-semibold rounded-full transition-colors"
          >
            {getTranslation(language, 'viewAllArticles')}
          </Link>
        </div>
      </div>

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
}