import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import ScrambleText from "@/components/ScrambleText";
import { getTranslation } from "@/components/localization";

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(null);
  const [language, setLanguage] = useState("en");

  useEffect(() => {
    const handleLanguageChange = (event) => setLanguage(event.detail);
    window.addEventListener("languageChange", handleLanguageChange);
    return () => window.removeEventListener("languageChange", handleLanguageChange);
  }, []);

  useEffect(() => {
    const faqData = {
      en: [
        { q: "What is VERSPEAK RSI platform?", a: "VERSPEAK is a Remote Simultaneous Interpretation platform. It allows you to organize professional simultaneous interpretation for offline, online and hybrid events of any scale without the need for traditional expensive equipment." },
        { q: "How is simultaneous interpretation different from consecutive?", a: "Simultaneous interpretation happens at the same time as the speaker's speech with a minimum delay of 2-3 seconds. Consecutive interpretation is performed in parts after each sentence or paragraph, which takes significantly more time." },
        { q: "What equipment do I need to use VERSPEAK?", a: "For listeners: a smartphone with VERSPEAK mobile app or a computer with a browser and headphones. For interpreters: a computer with good internet, professional headset, quiet room." },
        { q: "Do you provide professional interpreters?", a: "Yes, we have a database of over 500 professional interpreters for simultaneous interpretation in 50+ languages. All specialists have experience and go through strict selection." },
        { q: "How much do simultaneous interpretation services cost?", a: "The cost depends on the type of event, number of participants, language pairs and duration. Platform base cost starts from $300 per event. Use our calculator for exact calculation." }
      ],
      ru: [
        { q: "Что такое RSI platform VERSPEAK?", a: "VERSPEAK — это платформа для удаленного синхронного перевода. Она позволяет организовать профессиональный simultaneous interpretation для офлайн, онлайн и гибридных мероприятий любого масштаба без дорогостоящего оборудования." },
        { q: "Чем синхронный перевод отличается от последовательного?", a: "Синхронный перевод происходит одновременно с речью оратора с минимальной задержкой в 2-3 секунды. Последовательный перевод выполняется по частям после каждого предложения, что занимает значительно больше времени." },
        { q: "Какое оборудование нужно для использования VERSPEAK?", a: "Для слушателей: смартфон с приложением VERSPEAK или компьютер с браузером и наушники. Для переводчиков: компьютер с хорошим интернетом, профессиональная гарнитура, тихое помещение." },
        { q: "Предоставляете ли вы профессиональных переводчиков?", a: "Да, у нас есть база из более чем 500 профессиональных переводчиков для синхронного перевода на 50+ языков. Все специалисты имеют опыт и проходят строгий отбор." },
        { q: "Сколько стоят услуги синхронного перевода?", a: "Стоимость зависит от типа мероприятия, количества участников, языковых пар и продолжительности. Базовая стоимость платформы от 300$ за мероприятие. Воспользуйтесь нашим калькулятором для точного расчета." }
      ],
      es: [
        { q: "¿Qué es la plataforma VERSPEAK RSI?", a: "VERSPEAK es una plataforma de interpretación simultánea remota. Le permite organizar interpretación simultánea profesional para eventos offline, online e híbridos de cualquier escala sin necesidad de equipos costosos tradicionales." },
        { q: "¿En qué se diferencia la interpretación simultánea de la consecutiva?", a: "La interpretación simultánea ocurre al mismo tiempo que el discurso del orador con un retraso mínimo de 2-3 segundos. La interpretación consecutiva se realiza por partes después de cada oración o párrafo, lo que toma significativamente más tiempo." },
        { q: "¿Qué equipo necesito para usar VERSPEAK?", a: "Para oyentes: un smartphone con la aplicación móvil VERSPEAK o una computadora con navegador y auriculares. Para intérpretes: una computadora con buena conexión a internet, auriculares profesionales, sala tranquila." },
        { q: "¿Proporcionan intérpretes profesionales?", a: "Sí, tenemos una base de datos de más de 500 intérpretes profesionales para interpretación simultánea en 50+ idiomas. Todos los especialistas tienen experiencia y pasan por una selección rigurosa." },
        { q: "¿Cuánto cuesta el servicio de interpretación simultánea?", a: "El costo depende del tipo de evento, número de participantes, pares de idiomas y duración. El costo base de la plataforma comienza desde $300 por evento. Use nuestra calculadora para el cálculo exacto." }
      ],
      fr: [
        { q: "Qu'est-ce que la plateforme VERSPEAK RSI?", a: "VERSPEAK est une plateforme d'interprétation simultanée à distance. Elle vous permet d'organiser une interprétation simultanée professionnelle pour les événements offline, online et hybrides de toute envergure sans avoir besoin d'équipements coûteux traditionnels." },
        { q: "En quoi l'interprétation simultanée diffère-t-elle de la consecutive?", a: "L'interprétation simultanée se fait en même temps que le discours de l'orateur avec un délai minimum de 2-3 secondes. L'interprétation consécutive est effectuée par parties après chaque phrase ou paragraphe, ce qui prend beaucoup plus de temps." },
        { q: "Quel équipement dois-je pour utiliser VERSPEAK?", a: "Pour les auditeurs : un smartphone avec l'application mobile VERSPEAK ou un ordinateur avec un navigateur et des casques. Pour les interprètes : un ordinateur avec une bonne connexion Internet, un casque professionnel, une pièce calme." },
        { q: "Fournissez-vous des interprètes professionnels?", a: "Oui, nous avons une base de données de plus de 500 interprètes professionnels pour l'interprétation simultanée en 50+ langues. Tous les spécialistes ont de l'expérience et passent par une sélection stricte." },
        { q: "Combien coûtent les services d'interprétation simultanée?", a: "Le coût dépend du type d'événement, du nombre de participants, des paires de langues et de la durée. Le coût de base de la plateforme commence à partir de 300 $ par événement. Utilisez notre calculateur pour un calcul exact." }
      ],
      de: [
        { q: "Was ist die VERSPEAK RSI-Plattform?", a: "VERSPEAK ist eine Plattform für Remote-Simultanverdolmetschung. Sie können damit professionelle Simultanverdolmetschung für Offline-, Online- und Hybrid-Events jeder Größe ohne teure traditionelle Ausrüstung organisieren." },
        { q: "Wie unterscheidet sich Simultanverdolmetschung von Konsekutivverdolmetschung?", a: "Simultanverdolmetschung findet gleichzeitig mit der Rede des Redners mit einer minimalen Verzögerung von 2-3 Sekunden statt. Konsekutivverdolmetschung wird in Teilen nach jedem Satz oder Absatz durchgeführt, was erheblich länger dauert." },
        { q: "Welche Ausrüstung benötige ich, um VERSPEAK zu nutzen?", a: "Für Zuhörer: ein Smartphone mit der mobilen VERSPEAK-App oder ein Computer mit Browser und Kopfhörern. Für Dolmetscher: ein Computer mit guter Internetverbindung, professionelles Headset, ruhiger Raum." },
        { q: "Stellen Sie professionelle Dolmetscher zur Verfügung?", a: "Ja, wir haben eine Datenbank mit über 500 professionellen Dolmetschern für Simultanverdolmetschung in 50+ Sprachen. Alle Spezialisten haben Erfahrung und durchlaufen eine strenge Auswahl." },
        { q: "Wie viel kosten Simultanverdolmetschungsservices?", a: "Die Kosten hängen von der Art des Events, der Anzahl der Teilnehmer, den Sprachpaaren und der Dauer ab. Die Grundkosten der Plattform beginnen bei 300 $ pro Event. Verwenden Sie unseren Rechner für eine genaue Berechnung." }
      ],
      zh: [
        { q: "什么是VERSPEAK RSI平台?", a: "VERSPEAK是一个远程同声传译平台。它允许您为任何规模的离线、在线和混合活动组织专业同声传译，无需传统昂贵的设备。" },
        { q: "同声传译与连续传译有何不同?", a: "同声传译与演讲者的演讲同时进行，最小延迟为2-3秒。连续传译在每个句子或段落之后分部分进行，需要更多的时间。" },
        { q: "使用VERSPEAK需要什么设备?", a: "对于听众：带有VERSPEAK移动应用的智能手机或带有浏览器和耳机的计算机。对于口译员：具有良好互联网的计算机、专业耳机、安静的房间。" },
        { q: "您提供专业口译员吗?", a: "是的，我们拥有超过500名专业口译员的数据库，支持50多种语言的同声传译。所有专家都有经验并经过严格选拔。" },
        { q: "同声传译服务费用是多少?", a: "费用取决于活动类型、参与者数量、语言对和持续时间。平台基础费用从每个活动300美元起。使用我们的计算器进行精确计算。" }
      ],
      ar: [
        { q: "ما هي منصة VERSPEAK RSI؟", a: "VERSPEAK هي منصة ترجمة فورية عن بعد. تسمح لك بتنظيم ترجمة فورية احترافية للأحداث غير المتصلة والمتصلة والهجينة بأي حجم دون الحاجة إلى معدات تقليدية مكلفة." },
        { q: "كيف تختلف الترجمة الفورية عن المتتالية؟", a: "تحدث الترجمة الفورية في نفس الوقت الذي يتحدث فيه المتحدث بتأخير أدنى من 2-3 ثوان. يتم إجراء الترجمة المتتالية على دفعات بعد كل جملة أو فقرة، مما يستغرق وقتاً أطول بكثير." },
        { q: "ما المعدات التي أحتاجها لاستخدام VERSPEAK؟", a: "للمستمعين: هاتف ذكي يحتوي على تطبيق VERSPEAK أو جهاز كمبيوتر بمتصفح وسماعات رأس. للمترجمين الفوريين: جهاز كمبيوتر بإنترنت جيد وسماعة رأس احترافية وغرفة هادئة." },
        { q: "هل تقدمون مترجمين فوريين محترفين؟", a: "نعم، لدينا قاعدة بيانات تحتوي على أكثر من 500 مترجم فوري احترافي للترجمة الفورية في 50+ لغة. جميع المتخصصين لديهم خبرة ويمرون بعملية اختيار صارمة." },
        { q: "كم تكلفة خدمات الترجمة الفورية؟", a: "تعتمد التكلفة على نوع الحدث وعدد المشاركين وأزواج اللغات والمدة. تبدأ التكلفة الأساسية للمنصة من 300 دولار لكل حدث. استخدم حاسبتنا للحساب الدقيق." }
      ]
    };

    const questions = faqData[language] || faqData.en;
    const structuredData = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": questions.map(item => ({
        "@type": "Question",
        "name": item.q,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": item.a
        }
      }))
    };

    let script = document.querySelector('script[type="application/ld+json"][data-faq]');
    if (!script) {
      script = document.createElement("script");
      script.type = "application/ld+json";
      script.setAttribute("data-faq", "true");
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(structuredData);
  }, [language]);

  // Using full faqData from useEffect for all languages
  let fullFaqData = {
    en: [
      { q: "What is VERSPEAK RSI platform?", a: "VERSPEAK is a Remote Simultaneous Interpretation platform. It allows you to organize professional simultaneous interpretation for offline, online and hybrid events of any scale without the need for traditional expensive equipment." },
      { q: "How is simultaneous interpretation different from consecutive?", a: "Simultaneous interpretation happens at the same time as the speaker's speech with a minimum delay of 2-3 seconds. Consecutive interpretation is performed in parts after each sentence or paragraph, which takes significantly more time." },
      { q: "What equipment do I need to use VERSPEAK?", a: "For listeners: a smartphone with VERSPEAK mobile app or a computer with a browser and headphones. For interpreters: a computer with good internet, professional headset, quiet room." },
      { q: "Do you provide professional interpreters?", a: "Yes, we have a database of over 500 professional interpreters for simultaneous interpretation in 50+ languages. All specialists have experience and go through strict selection." },
      { q: "How much do simultaneous interpretation services cost?", a: "The cost depends on the type of event, number of participants, language pairs and duration. Platform base cost starts from $300 per event. Use our calculator for exact calculation." }
    ],
    ru: [
      { q: "Что такое RSI platform VERSPEAK?", a: "VERSPEAK — это платформа для удаленного синхронного перевода. Она позволяет организовать профессиональный simultaneous interpretation для офлайн, онлайн и гибридных мероприятий любого масштаба без дорогостоящего оборудования." },
      { q: "Чем синхронный перевод отличается от последовательного?", a: "Синхронный перевод происходит одновременно с речью оратора с минимальной задержкой в 2-3 секунды. Последовательный перевод выполняется по частям после каждого предложения, что занимает значительно больше времени." },
      { q: "Какое оборудование нужно для использования VERSPEAK?", a: "Для слушателей: смартфон с приложением VERSPEAK или компьютер с браузером и наушники. Для переводчиков: компьютер с хорошим интернетом, профессиональная гарнитура, тихое помещение." },
      { q: "Предоставляете ли вы профессиональных переводчиков?", a: "Да, у нас есть база из более чем 500 профессиональных переводчиков для синхронного перевода на 50+ языков. Все специалисты имеют опыт и проходят строгий отбор." },
      { q: "Сколько стоят услуги синхронного перевода?", a: "Стоимость зависит от типа мероприятия, количества участников, языковых пар и продолжительности. Базовая стоимость платформы от 300$ за мероприятие. Воспользуйтесь нашим калькулятором для точного расчета." }
    ],
    es: [
      { q: "¿Qué es la plataforma VERSPEAK RSI?", a: "VERSPEAK es una plataforma de interpretación simultánea remota. Le permite organizar interpretación simultánea profesional para eventos offline, online e híbridos de cualquier escala sin necesidad de equipos costosos tradicionales." },
      { q: "¿En qué se diferencia la interpretación simultánea de la consecutiva?", a: "La interpretación simultánea ocurre al mismo tiempo que el discurso del orador con un retraso mínimo de 2-3 segundos. La interpretación consecutiva se realiza por partes después de cada oración o párrafo, lo que toma significativamente más tiempo." },
      { q: "¿Qué equipo necesito para usar VERSPEAK?", a: "Para oyentes: un smartphone con la aplicación móvil VERSPEAK o una computadora con navegador y auriculares. Para intérpretes: una computadora con buena conexión a internet, auriculares profesionales, sala tranquila." },
      { q: "¿Proporcionan intérpretes profesionales?", a: "Sí, tenemos una base de datos de más de 500 intérpretes profesionales para interpretación simultánea en 50+ idiomas. Todos los especialistas tienen experiencia y pasan por una selección rigurosa." },
      { q: "¿Cuánto cuesta el servicio de interpretación simultánea?", a: "El costo depende del tipo de evento, número de participantes, pares de idiomas y duración. El costo base de la plataforma comienza desde $300 por evento. Use nuestra calculadora para el cálculo exacto." }
    ],
    fr: [
      { q: "Qu'est-ce que la plateforme VERSPEAK RSI?", a: "VERSPEAK est une plateforme d'interprétation simultanée à distance. Elle vous permet d'organiser une interprétation simultanée professionnelle pour les événements offline, online et hybrides de toute envergure sans avoir besoin d'équipements coûteux traditionnels." },
      { q: "En quoi l'interprétation simultanée diffère-t-elle de la consecutive?", a: "L'interprétation simultanée se fait en même temps que le discours de l'orateur avec un délai minimum de 2-3 secondes. L'interprétation consécutive est effectuée par parties après chaque phrase ou paragraphe, ce qui prend beaucoup plus de temps." },
      { q: "Quel équipement dois-je pour utiliser VERSPEAK?", a: "Pour les auditeurs : un smartphone avec l'application mobile VERSPEAK ou un ordinateur avec un navigateur et des casques. Pour les interprètes : un ordinateur avec une bonne connexion Internet, un casque professionnel, une pièce calme." },
      { q: "Fournissez-vous des interprètes professionnels?", a: "Oui, nous avons une base de données de plus de 500 interprètes professionnels pour l'interprétation simultanée en 50+ langues. Tous les spécialistes ont de l'expérience et passent par une sélection stricte." },
      { q: "Combien coûtent les services d'interprétation simultanée?", a: "Le coût dépend du type d'événement, du nombre de participants, des paires de langues et de la durée. Le coût de base de la plateforme commence à partir de 300 $ par événement. Utilisez notre calculateur pour un calcul exact." }
    ],
    de: [
      { q: "Was ist die VERSPEAK RSI-Plattform?", a: "VERSPEAK ist eine Plattform für Remote-Simultanverdolmetschung. Sie können damit professionelle Simultanverdolmetschung für Offline-, Online- und Hybrid-Events jeder Größe ohne teure traditionelle Ausrüstung organisieren." },
      { q: "Wie unterscheidet sich Simultanverdolmetschung von Konsekutivverdolmetschung?", a: "Simultanverdolmetschung findet gleichzeitig mit der Rede des Redners mit einer minimalen Verzögerung von 2-3 Sekunden statt. Konsekutivverdolmetschung wird in Teilen nach jedem Satz oder Absatz durchgeführt, was erheblich länger dauert." },
      { q: "Welche Ausrüstung benötige ich, um VERSPEAK zu nutzen?", a: "Für Zuhörer: ein Smartphone mit der mobilen VERSPEAK-App oder ein Computer mit Browser und Kopfhörern. Für Dolmetscher: ein Computer mit guter Internetverbindung, professionelles Headset, ruhiger Raum." },
      { q: "Stellen Sie professionelle Dolmetscher zur Verfügung?", a: "Ja, wir haben eine Datenbank mit über 500 professionellen Dolmetschern für Simultanverdolmetschung in 50+ Sprachen. Alle Spezialisten haben Erfahrung und durchlaufen eine strenge Auswahl." },
      { q: "Wie viel kosten Simultanverdolmetschungsservices?", a: "Die Kosten hängen von der Art des Events, der Anzahl der Teilnehmer, den Sprachpaaren und der Dauer ab. Die Grundkosten der Plattform beginnen bei 300 $ pro Event. Verwenden Sie unseren Rechner für eine genaue Berechnung." }
    ],
    zh: [
      { q: "什么是VERSPEAK RSI平台?", a: "VERSPEAK是一个远程同声传译平台。它允许您为任何规模的离线、在线和混合活动组织专业同声传译，无需传统昂贵的设备。" },
      { q: "同声传译与连续传译有何不同?", a: "同声传译与演讲者的演讲同时进行，最小延迟为2-3秒。连续传译在每个句子或段落之后分部分进行，需要更多的时间。" },
      { q: "使用VERSPEAK需要什么设备?", a: "对于听众：带有VERSPEAK移动应用的智能手机或带有浏览器和耳机的计算机。对于口译员：具有良好互联网的计算机、专业耳机、安静的房间。" },
      { q: "您提供专业口译员吗?", a: "是的，我们拥有超过500名专业口译员的数据库，支持50多种语言的同声传译。所有专家都有经验并经过严格选拔。" },
      { q: "同声传译服务费用是多少?", a: "费用取决于活动类型、参与者数量、语言对和持续时间。平台基础费用从每个活动300美元起。使用我们的计算器进行精确计算。" }
    ],
    ar: [
      { q: "ما هي منصة VERSPEAK RSI؟", a: "VERSPEAK هي منصة ترجمة فورية عن بعد. تسمح لك بتنظيم ترجمة فورية احترافية للأحداث غير المتصلة والمتصلة والهجينة بأي حجم دون الحاجة إلى معدات تقليدية مكلفة." },
      { q: "كيف تختلف الترجمة الفورية عن المتتالية؟", a: "تحدث الترجمة الفورية في نفس الوقت الذي يتحدث فيه المتحدث بتأخير أدنى من 2-3 ثوان. يتم إجراء الترجمة المتتالية على دفعات بعد كل جملة أو فقرة، مما يستغرق وقتاً أطول بكثير." },
      { q: "ما المعدات التي أحتاجها لاستخدام VERSPEAK؟", a: "للمستمعين: هاتف ذكي يحتوي على تطبيق VERSPEAK أو جهاز كمبيوتر بمتصفح وسماعات رأس. للمترجمين الفوريين: جهاز كمبيوتر بإنترنت جيد وسماعة رأس احترافية وغرفة هادئة." },
      { q: "هل تقدمون مترجمين فوريين محترفين؟", a: "نعم، لدينا قاعدة بيانات تحتوي على أكثر من 500 مترجم فوري احترافي للترجمة الفورية في 50+ لغة. جميع المتخصصين لديهم خبرة ويمرون بعملية اختيار صارمة." },
      { q: "كم تكلفة خدمات الترجمة الفورية؟", a: "تعتمد التكلفة على نوع الحدث وعدد المشاركين وأزواج اللغات والمدة. تبدأ التكلفة الأساسية للمنصة من 300 دولار لكل حدث. استخدم حاسبتنا للحساب الدقيق." }
    ]
  };

  const questions = fullFaqData[language] || fullFaqData.en;

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-purple-600 mb-4">
            {getTranslation(language, 'faqTitle')}
          </h2>
          <p className="text-xl text-gray-600">
            {getTranslation(language, 'faqSubtitle')}
          </p>
        </motion.div>

        <div className="space-y-4">
          {questions.map((item, index) => {
            const isOpen = openIndex === index;
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full px-6 py-5 text-left flex justify-between items-center hover:bg-violet-50 transition-colors"
                >
                  <span className="text-lg font-semibold text-gray-900 pr-4">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-violet-600 flex-shrink-0 transition-transform ${
                      isOpen ? "transform rotate-180" : ""
                    }`}
                  />
                </button>
                
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 pb-5 text-gray-700 leading-relaxed">
                        {item.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}