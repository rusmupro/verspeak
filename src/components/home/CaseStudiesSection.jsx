import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Building2, Calendar, TrendingUp } from "lucide-react";
import { getTranslation } from "@/components/localization";

export default function CaseStudiesSection() {
  const [language, setLanguage] = useState(() => localStorage.getItem('selectedLanguage') || "en");
  const [selectedCase, setSelectedCase] = useState(null);
  const [scrollPosition, setScrollPosition] = useState(0);

  useEffect(() => {
    const handleLanguageChange = (e) => setLanguage(e.detail);
    window.addEventListener("languageChange", handleLanguageChange);
    return () => window.removeEventListener("languageChange", handleLanguageChange);
  }, []);

  const getCaseStudies = () => {
    const cases = {
      en: [
        {
          title: "EXPO-2020 Dubai",
          client: "EXPO Corporation",
          category: "International Exhibition",
          image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6968be971d65409963f20edb/ae90112c5_image.png",
          stats: { participants: "25,000+", languages: "12", days: "180" },
          challenge: "Organization of simultaneous interpretation for the largest international exhibition with representatives from 192 countries. Need to ensure the highest quality simultaneous interpretation for thousands of visitors daily.",
          solution: "Implementation of VERSPEAK RSI platform using mobile app for listeners and remote booths for interpreters. Creating infrastructure to support 12 language pairs simultaneously.",
          results: "Served 25,000+ participants, 99.8% platform uptime over 180 days, Average translation quality rating: 4.9/5, 40% budget savings compared to traditional equipment",
          testimonial: { text: "VERSPEAK ensured flawless simultaneous interpretation throughout the exhibition. Their RSI platform exceeded all our expectations.", author: "Mohammed Al-Rashid, Technical Director, EXPO-2020" }
        },
        {
          title: "G20 Business Forum",
          client: "G20 Organizing Committee",
          category: "Government Forum",
          image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=1200&q=80",
          stats: { participants: "5,000+", languages: "8", days: "3" },
          challenge: "Ensuring the highest level of simultaneous interpretation for business leaders and government delegations. Requirements for information security and confidentiality.",
          solution: "Deployment of secure RSI platform with end-to-end encryption. Engaging top interpreters with clearance for confidential information. Hybrid format with offline and online participants.",
          results: "100% successful sessions without technical issues, Compliance with all security requirements, Positive feedback from delegations of all countries, 60% reduction in event carbon footprint",
          testimonial: { text: "VERSPEAK's professionalism and the reliability of their RSI platform allowed us to focus on forum content without worrying about technical aspects.", author: "Dr. Sarah Mitchell, Chief Organizer, G20 Business Forum" }
        },
        {
          title: "Tech Summit 2023",
          client: "Global Tech Alliance",
          category: "Technology Conference",
          image: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=1200&q=80",
          stats: { participants: "15,000+", languages: "6", days: "5" },
          challenge: "Organization of simultaneous interpretation for a fully virtual conference with participants from 80+ countries. Need for integration with online streaming platform.",
          solution: "Fully remote solution based on VERSPEAK RSI platform. Integration with Zoom and YouTube for live streaming. Using AI for automatic speech recognition and interpreter support.",
          results: "15,000+ online participants from 80+ countries, Average interpretation delay less than 2 seconds, 95% of participants rated translation quality as excellent, Recording of all sessions with interpretation for later viewing",
          testimonial: { text: "VERSPEAK made the impossible possible. Their RSI platform provided seamless simultaneous interpretation for our global audience.", author: "James Chen, CEO, Global Tech Alliance" }
        },
        {
          title: "Medical Congress 2024",
          client: "International Medical Association",
          category: "Medical Congress",
          image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200&q=80",
          stats: { participants: "3,500+", languages: "5", days: "4" },
          challenge: "Ensuring accurate medical interpretation for an international congress with multiple parallel sessions and complex terminology.",
          solution: "Selection of specialized medical interpreters. Using VERSPEAK RSI platform with terminology database function. Hybrid format with ability to switch between halls.",
          results: "3,500+ participants in hybrid format, 20 parallel sessions with simultaneous interpretation, Specialized terminology accuracy 99%, Positive feedback from the scientific committee",
          testimonial: { text: "The quality of medical interpretation from VERSPEAK was exceptional. Their interpreters demonstrated deep understanding of complex medical terminology.", author: "Prof. Elena Volkov, President, International Medical Association" }
        },
        {
          title: "Coca-Cola Arena",
          client: "Coca-Cola Arena",
          category: "Large Venue Event",
          image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6968be971d65409963f20edb/31554ff13_image.png",
          stats: { participants: "10,000+", languages: "10", days: "1" },
          challenge: "10 languages and 10,000 listeners – an impossible mission for classical simultaneous interpretation equipment.",
          solution: "VERSPEAK RSI platform with mobile app for massive audience, eliminating traditional equipment limitations.",
          results: "Successfully served 10,000+ listeners simultaneously across 10 languages with zero equipment constraints",
          testimonial: { text: "VERSPEAK made the impossible possible. Traditional equipment couldn't handle this scale.", author: "Event Manager, Coca-Cola Arena" }
        },
        {
          title: "Armani Hotel",
          client: "Armani Hotel Dubai",
          category: "Private Event",
          image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6968be971d65409963f20edb/2a5640976_image.png",
          stats: { participants: "1,000+", languages: "5", days: "1" },
          challenge: "5 languages and 1,000 listeners at exclusive private event requiring seamless interpretation.",
          solution: "Discrete VERSPEAK mobile solution providing professional interpretation without bulky equipment.",
          results: "Flawless interpretation delivery maintaining the elegant atmosphere of the exclusive venue",
          testimonial: { text: "VERSPEAK's solution was invisible yet perfect – exactly what we needed for our high-end event.", author: "Event Director, Armani Hotel" }
        }
      ],
      ru: [
        {
          title: "EXPO-2020 Дубай",
          client: "EXPO Corporation",
          category: "Международная выставка",
          image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6968be971d65409963f20edb/ae90112c5_image.png",
          stats: { participants: "25 000+", languages: "12", days: "180" },
          challenge: "Организация синхронного перевода для крупнейшей международной выставки с участием представителей из 192 стран. Необходимость обеспечить simultaneous interpretation высочайшего качества для тысяч посетителей ежедневно.",
          solution: "Внедрение RSI platform VERSPEAK с использованием мобильного приложения для слушателей и удаленных кабин для переводчиков. Создание инфраструктуры для поддержки 12 языковых направлений одновременно.",
          results: "Обслужено более 25,000 участников, 99.8% uptime платформы за 180 дней, Средняя оценка качества перевода: 4.9/5, Экономия бюджета на 40% по сравнению с традиционным оборудованием",
          testimonial: { text: "VERSPEAK обеспечила безупречную работу синхронного перевода на всем протяжении выставки. Их RSI platform превзошла все наши ожидания.", author: "Mohammed Al-Rashid, Technical Director, EXPO-2020" }
        },
        {
          title: "G20 Business Forum",
          client: "G20 Organizing Committee",
          category: "Правительственный форум",
          image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=1200&q=80",
          stats: { participants: "5 000+", languages: "8", days: "3" },
          challenge: "Обеспечение синхронного перевода высочайшего уровня для лидеров бизнеса и правительственных делегаций. Требования к безопасности и конфиденциальности информации.",
          solution: "Развертывание защищенной RSI platform с end-to-end шифрованием. Привлечение топовых переводчиков с допуском к работе с конфиденциальной информацией. Гибридный формат с офлайн и онлайн участниками.",
          results: "100% успешных сессий без технических сбоев, Соблюдение всех требований безопасности, Положительные отзывы от делегаций всех стран, Сокращение углеродного следа мероприятия на 60%",
          testimonial: { text: "Профессионализм команды VERSPEAK и надежность их RSI platform позволили нам сосредоточиться на содержании форума, не беспокоясь о технической стороне.", author: "Dr. Sarah Mitchell, Chief Organizer, G20 Business Forum" }
        },
        {
          title: "Tech Summit 2023",
          client: "Global Tech Alliance",
          category: "Технологическая конференция",
          image: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=1200&q=80",
          stats: { participants: "15 000+", languages: "6", days: "5" },
          challenge: "Организация синхронного перевода для полностью виртуальной конференции с участниками из 80+ стран. Необходимость интеграции с платформой для онлайн-трансляций.",
          solution: "Полностью удаленное решение на базе RSI platform VERSPEAK. Интеграция с Zoom и YouTube для прямых трансляций. Использование AI для автоматического распознавания речи и поддержки переводчиков.",
          results: "15,000+ онлайн-участников из 80+ стран, Средняя задержка перевода менее 2 секунд, 95% участников оценили качество перевода как отличное, Запись всех сессий с переводом для последующего просмотра",
          testimonial: { text: "VERSPEAK сделала невозможное возможным. Их RSI platform обеспечила seamless simultaneous interpretation для нашей глобальной аудитории.", author: "James Chen, CEO, Global Tech Alliance" }
        },
        {
          title: "Medical Congress 2024",
          client: "International Medical Association",
          category: "Медицинский конгресс",
          image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200&q=80",
          stats: { participants: "3 500+", languages: "5", days: "4" },
          challenge: "Обеспечение точного медицинского перевода для международного конгресса с множеством параллельных сессий и сложной терминологией.",
          solution: "Подбор специализированных медицинских переводчиков. Использование RSI platform VERSPEAK с функцией терминологической базы. Гибридный формат с возможностью переключения между залами.",
          results: "3,500+ участников в гибридном формате, 20 параллельных сессий с синхронным переводом, Точность специализированной терминологии 99%, Положительные отзывы от научного комитета",
          testimonial: { text: "Качество медицинского перевода от VERSPEAK было исключительным. Их переводчики продемонстрировали глубокое понимание сложной медицинской терминологии.", author: "Prof. Elena Volkov, President, International Medical Association" }
        },
        {
          title: "Coca-Cola Arena",
          client: "Coca-Cola Arena",
          category: "Крупная площадка",
          image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6968be971d65409963f20edb/31554ff13_image.png",
          stats: { participants: "10 000+", languages: "10", days: "1" },
          challenge: "10 языков и 10 000 слушателей – невыполнимая миссия для классического оборудования синхронного перевода.",
          solution: "Платформа VERSPEAK RSI с мобильным приложением для массовой аудитории, устраняющая ограничения традиционного оборудования.",
          results: "Успешно обслужено 10 000+ слушателей одновременно на 10 языках без ограничений оборудования",
          testimonial: { text: "VERSPEAK сделала невозможное возможным. Традиционное оборудование не справилось бы с таким масштабом.", author: "Менеджер мероприятия, Coca-Cola Arena" }
        },
        {
          title: "Armani Hotel",
          client: "Armani Hotel Dubai",
          category: "Частное мероприятие",
          image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6968be971d65409963f20edb/2a5640976_image.png",
          stats: { participants: "1 000+", languages: "5", days: "1" },
          challenge: "5 языков и 1 000 слушателей на эксклюзивном частном мероприятии, требующем безупречного перевода.",
          solution: "Деликатное мобильное решение VERSPEAK, обеспечивающее профессиональный перевод без громоздкого оборудования.",
          results: "Безупречная доставка перевода с сохранением элегантной атмосферы эксклюзивной площадки",
          testimonial: { text: "Решение VERSPEAK было незаметным, но идеальным – именно то, что нам было нужно для нашего премиум-мероприятия.", author: "Директор мероприятия, Armani Hotel" }
        }
      ]
    };
    return cases[language] || cases.en;
  };

  const caseStudies = getCaseStudies();

  const scroll = (direction) => {
    const container = document.getElementById('cases-scroll');
    const scrollAmount = 400;
    if (container) {
      container.scrollBy({ left: direction === 'left' ? -scrollAmount : scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-purple-600 mb-4">
            {getTranslation(language, 'caseStudiesTitle')}
          </h2>
          <p className="text-xl text-gray-600">
            {getTranslation(language, 'caseStudiesSubtitle')}
          </p>
        </motion.div>

        <div className="relative">
          <button
            onClick={() => scroll('left')}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white/90 hover:bg-white p-3 rounded-full shadow-lg transition-all"
          >
            <ChevronLeft className="w-6 h-6 text-purple-600" />
          </button>

          <div
            id="cases-scroll"
            className="flex gap-6 overflow-x-auto scrollbar-hide scroll-smooth pb-4 px-12"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {caseStudies.map((caseStudy, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                onClick={() => setSelectedCase(caseStudy)}
                className="flex-shrink-0 w-80 bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all cursor-pointer group"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={caseStudy.image}
                    alt={caseStudy.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-purple-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {caseStudy.category}
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{caseStudy.title}</h3>
                  <p className="text-gray-600 mb-4 flex items-center gap-2">
                    <Building2 className="w-4 h-4" />
                    {caseStudy.client}
                  </p>

                  <div className="grid grid-cols-3 gap-3">
                    {Object.entries(caseStudy.stats).map(([key, value]) => (
                      <div key={key} className="text-center">
                        <div className="text-2xl font-bold text-purple-600">{value}</div>
                        <div className="text-xs text-gray-500 capitalize">{key}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <button
            onClick={() => scroll('right')}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white/90 hover:bg-white p-3 rounded-full shadow-lg transition-all"
          >
            <ChevronRight className="w-6 h-6 text-purple-600" />
          </button>
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedCase && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCase(null)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="relative">
                <img
                  src={selectedCase.image}
                  alt={selectedCase.title}
                  className="w-full h-64 object-cover"
                />
                <button
                  onClick={() => setSelectedCase(null)}
                  className="absolute top-4 right-4 bg-white/90 hover:bg-white p-2 rounded-full shadow-lg"
                >
                  <X className="w-6 h-6 text-gray-900" />
                </button>
                <div className="absolute bottom-4 left-4 bg-purple-600 text-white px-4 py-2 rounded-full font-semibold">
                  {selectedCase.category}
                </div>
              </div>

              <div className="p-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-2">{selectedCase.title}</h2>
                <p className="text-xl text-gray-600 mb-6 flex items-center gap-2">
                  <Building2 className="w-5 h-5" />
                  {selectedCase.client}
                </p>

                <div className="grid grid-cols-3 gap-6 mb-8 p-6 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl">
                  {Object.entries(selectedCase.stats).map(([key, value]) => (
                    <div key={key} className="text-center">
                      <div className="text-4xl font-bold text-purple-600 mb-1">{value}</div>
                      <div className="text-sm text-gray-600 capitalize">{key}</div>
                    </div>
                  ))}
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-purple-600" />
                      Challenge
                    </h3>
                    <p className="text-gray-700 leading-relaxed">{selectedCase.challenge}</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">Solution</h3>
                    <p className="text-gray-700 leading-relaxed">{selectedCase.solution}</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">Results</h3>
                    <p className="text-gray-700 leading-relaxed">{selectedCase.results}</p>
                  </div>

                  <div className="bg-gray-50 p-6 rounded-xl border-l-4 border-purple-600">
                    <p className="text-gray-700 italic mb-3">"{selectedCase.testimonial.text}"</p>
                    <p className="text-sm text-gray-600 font-semibold">{selectedCase.testimonial.author}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
}