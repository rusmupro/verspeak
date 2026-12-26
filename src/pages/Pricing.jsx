import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import SEO from "@/components/SEO";
import Breadcrumbs from "@/components/Breadcrumbs";
import ScrambleText from "@/components/ScrambleText";
import { getTranslation } from "@/components/localization";

export default function Pricing() {
  const [language, setLanguage] = useState("en");

  useEffect(() => {
    const handleLanguageChange = (e) => {
      setLanguage(e.detail);
    };
    window.addEventListener("languageChange", handleLanguageChange);
    return () => window.removeEventListener("languageChange", handleLanguageChange);
  }, []);
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": "VERSPEAK RSI Platform",
    "description": "Платформа для синхронного перевода",
    "offers": {
      "@type": "AggregateOffer",
      "lowPrice": "300",
      "highPrice": "500",
      "priceCurrency": "USD"
    }
  };

  const plansData = {
    en: [
      { name: "Online", description: "For virtual events", price: "from 300", currency: "$", period: "per event", features: ["VERSPEAK platform for online interpretation", "Virtual interpreter booths", "Up to 500 listeners", "Up to 5 language channels", "24/7 technical support", "Event recording with interpretation", "Statistics and analytics", "Mobile app branding"], recommended: false, color: "from-blue-600 to-indigo-600" },
      { name: "Hybrid", description: "Offline + Online participants", price: "from 400", currency: "$", period: "per event", features: ["All Online plan features", "Integration with offline equipment", "Up to 1000 listeners", "Up to 10 language channels", "Technical specialist on-site", "Equipment setup on-site", "Backup communication channels", "Priority support", "Individual staff training"], recommended: true, color: "from-violet-600 to-purple-600" },
      { name: "Offline", description: "For in-person events", price: "from 500", currency: "$", period: "per event", features: ["Mobile app for listeners", "Interpreter booths on-site", "Unlimited listeners", "Up to 15 language channels", "Full equipment package", "Technical team on-site", "Backup equipment", "Mixer console connection", "Audio system integration", "Full technical support"], recommended: false, color: "from-orange-600 to-red-600" }
    ],
    ru: [
      { name: "Онлайн", description: "Для виртуальных мероприятий", price: "от 300", currency: "$", period: "за мероприятие", features: ["Платформа VERSPEAK для онлайн-перевода", "Виртуальные кабины для переводчиков", "До 500 слушателей", "До 5 языковых каналов", "Техническая поддержка 24/7", "Запись мероприятия с переводом", "Статистика и аналитика", "Брендирование мобильного приложения"], recommended: false, color: "from-blue-600 to-indigo-600" },
      { name: "Гибрид", description: "Офлайн + Онлайн участники", price: "от 400", currency: "$", period: "за мероприятие", features: ["Все возможности плана 'Онлайн'", "Интеграция с офлайн оборудованием", "До 1000 слушателей", "До 10 языковых каналов", "Выезд технического специалиста", "Настройка оборудования на месте", "Резервные каналы связи", "Приоритетная поддержка", "Индивидуальное обучение персонала"], recommended: true, color: "from-violet-600 to-purple-600" },
      { name: "Офлайн", description: "Для очных мероприятий", price: "от 500", currency: "$", period: "за мероприятие", features: ["Мобильное приложение для слушателей", "Кабины для переводчиков на месте", "Неограниченное количество слушателей", "До 15 языковых каналов", "Полный комплект оборудования", "Техническая команда на месте", "Резервное оборудование", "Подключение к микшерному пульту", "Интеграция с системой звука", "Полная техническая поддержка"], recommended: false, color: "from-orange-600 to-red-600" }
    ],
    es: [
      { name: "En Línea", description: "Para eventos virtuales", price: "desde 300", currency: "$", period: "por evento", features: ["Plataforma VERSPEAK para interpretación en línea", "Cabinas virtuales para intérpretes", "Hasta 500 oyentes", "Hasta 5 canales de idioma", "Soporte técnico 24/7", "Grabación de evento con interpretación", "Estadísticas y análisis", "Marca en la aplicación móvil"], recommended: false, color: "from-blue-600 to-indigo-600" },
      { name: "Híbrido", description: "Participantes presenciales + en línea", price: "desde 400", currency: "$", period: "por evento", features: ["Todas las características del plan En Línea", "Integración con equipos presenciales", "Hasta 1000 oyentes", "Hasta 10 canales de idioma", "Especialista técnico en el sitio", "Configuración de equipos en el sitio", "Canales de comunicación de respaldo", "Soporte prioritario", "Capacitación individual del personal"], recommended: true, color: "from-violet-600 to-purple-600" },
      { name: "Presencial", description: "Para eventos en persona", price: "desde 500", currency: "$", period: "por evento", features: ["Aplicación móvil para oyentes", "Cabinas de intérpretes en el sitio", "Oyentes ilimitados", "Hasta 15 canales de idioma", "Paquete completo de equipos", "Equipo técnico en el sitio", "Equipos de respaldo", "Conexión a consola de mezcla", "Integración del sistema de audio", "Soporte técnico completo"], recommended: false, color: "from-orange-600 to-red-600" }
    ],
    fr: [
      { name: "En Ligne", description: "Pour les événements virtuels", price: "à partir de 300", currency: "$", period: "par événement", features: ["Plateforme VERSPEAK pour l'interprétation en ligne", "Cabines virtuelles pour interprètes", "Jusqu'à 500 auditeurs", "Jusqu'à 5 canaux de langue", "Support technique 24/7", "Enregistrement d'événement avec interprétation", "Statistiques et analyse", "Marque d'application mobile"], recommended: false, color: "from-blue-600 to-indigo-600" },
      { name: "Hybride", description: "Participants en présentiel + en ligne", price: "à partir de 400", currency: "$", period: "par événement", features: ["Toutes les fonctionnalités du plan En Ligne", "Intégration avec équipement en présentiel", "Jusqu'à 1000 auditeurs", "Jusqu'à 10 canaux de langue", "Spécialiste technique sur site", "Configuration d'équipements sur site", "Canaux de communication de secours", "Support prioritaire", "Formation individuelle du personnel"], recommended: true, color: "from-violet-600 to-purple-600" },
      { name: "Présentiel", description: "Pour les événements en personne", price: "à partir de 500", currency: "$", period: "par événement", features: ["Application mobile pour auditeurs", "Cabines d'interprètes sur site", "Auditeurs illimités", "Jusqu'à 15 canaux de langue", "Ensemble complet d'équipements", "Équipe technique sur site", "Équipements de secours", "Connexion à console de mixage", "Intégration du système audio", "Support technique complet"], recommended: false, color: "from-orange-600 to-red-600" }
    ],
    de: [
      { name: "Online", description: "Für virtuelle Veranstaltungen", price: "ab 300", currency: "$", period: "pro Veranstaltung", features: ["VERSPEAK-Plattform für Online-Dolmetschung", "Virtuelle Dolmetscherkabinen", "Bis zu 500 Hörer", "Bis zu 5 Sprachkanäle", "Technischer Support 24/7", "Veranstaltungsaufzeichnung mit Dolmetschung", "Statistiken und Analytik", "Mobile App-Branding"], recommended: false, color: "from-blue-600 to-indigo-600" },
      { name: "Hybrid", description: "Vor-Ort + Online-Teilnehmer", price: "ab 400", currency: "$", period: "pro Veranstaltung", features: ["Alle Funktionen des Online-Plans", "Integration mit Vor-Ort-Ausrüstung", "Bis zu 1000 Hörer", "Bis zu 10 Sprachkanäle", "Techniker vor Ort", "Ausrüstungsaufbau vor Ort", "Backup-Kommunikationskanäle", "Prioritäts-Support", "Individuelle Schulung des Personals"], recommended: true, color: "from-violet-600 to-purple-600" },
      { name: "Vor-Ort", description: "Für Veranstaltungen in Person", price: "ab 500", currency: "$", period: "pro Veranstaltung", features: ["Mobile App für Hörer", "Dolmetscherkabinen vor Ort", "Unbegrenzte Hörer", "Bis zu 15 Sprachkanäle", "Komplettes Ausrüstungspaket", "Technisches Team vor Ort", "Backup-Ausrüstung", "Mischpultverbindung", "Audiosystemintegration", "Vollständiger technischer Support"], recommended: false, color: "from-orange-600 to-red-600" }
    ],
    zh: [
      { name: "在线", description: "适用于虚拟活动", price: "起价300", currency: "$", period: "每场活动", features: ["VERSPEAK在线传译平台", "虚拟口译展台", "最多500名听众", "最多5个语言频道", "24/7技术支持", "活动录制带有口译", "统计和分析", "移动应用品牌"], recommended: false, color: "from-blue-600 to-indigo-600" },
      { name: "混合", description: "线下+在线参与者", price: "起价400", currency: "$", period: "每场活动", features: ["在线计划的所有功能", "与线下设备集成", "最多1000名听众", "最多10个语言频道", "现场技术专家", "现场设备设置", "备份通信渠道", "优先支持", "个人员工培训"], recommended: true, color: "from-violet-600 to-purple-600" },
      { name: "线下", description: "适用于面对面活动", price: "起价500", currency: "$", period: "每场活动", features: ["听众移动应用", "现场口译展台", "无限听众", "最多15个语言频道", "完整的设备包", "现场技术团队", "备份设备", "混音器控制台连接", "音频系统集成", "完整的技术支持"], recommended: false, color: "from-orange-600 to-red-600" }
    ],
    ar: [
      { name: "عبر الإنترنت", description: "للأحداث الافتراضية", price: "من 300", currency: "$", period: "لكل حدث", features: ["منصة VERSPEAK للترجمة الفورية عبر الإنترنت", "أكشاك افتراضية للمترجمين الفوريين", "حتى 500 مستمع", "حتى 5 قنوات لغة", "الدعم الفني 24/7", "تسجيل الحدث مع الترجمة الفورية", "الإحصائيات والتحليل", "علامة تطبيق الجوال"], recommended: false, color: "from-blue-600 to-indigo-600" },
      { name: "هجين", description: "المشاركون الحضوريون + عبر الإنترنت", price: "من 400", currency: "$", period: "لكل حدث", features: ["جميع ميزات خطة عبر الإنترنت", "التكامل مع معدات الحضور الشخصي", "حتى 1000 مستمع", "حتى 10 قنوات لغة", "متخصص تقني في الموقع", "إعداد المعدات في الموقع", "قنوات الاتصال الاحتياطية", "الدعم ذو الأولوية", "التدريب الفردي للموظفين"], recommended: true, color: "from-violet-600 to-purple-600" },
      { name: "حضور شخصي", description: "للأحداث وجهاً لوجه", price: "من 500", currency: "$", period: "لكل حدث", features: ["تطبيق الهاتف المحمول للمستمعين", "أكشاك المترجمين الفوريين في الموقع", "عدد غير محدود من المستمعين", "حتى 15 قنوات لغة", "حزمة معدات كاملة", "فريق تقني في الموقع", "معدات احتياطية", "اتصال كونسول الخلط", "تكامل نظام الصوت", "دعم تقني كامل"], recommended: false, color: "from-orange-600 to-red-600" }
    ]
  };

  const additionalServicesData = {
    en: [
      { name: "Professional Interpreters", price: "from $200 per hour per language" },
      { name: "On-site Technical Support", price: "from $150 per day" },
      { name: "Additional Equipment", price: "from $100 per set" },
      { name: "Recording and Editing", price: "from $300 per day" },
      { name: "Individual Training", price: "from $200 per session" }
    ],
    ru: [
      { name: "Профессиональные переводчики", price: "от 200$ за час на язык" },
      { name: "Техническая поддержка на месте", price: "от 150$ за день" },
      { name: "Дополнительное оборудование", price: "от 100$ за комплект" },
      { name: "Запись и монтаж мероприятия", price: "от 300$ за день" },
      { name: "Индивидуальное обучение", price: "от 200$ за сессию" }
    ],
    es: [
      { name: "Intérpretes Profesionales", price: "desde $200 por hora por idioma" },
      { name: "Soporte Técnico en el Sitio", price: "desde $150 por día" },
      { name: "Equipos Adicionales", price: "desde $100 por juego" },
      { name: "Grabación y Edición", price: "desde $300 por día" },
      { name: "Capacitación Individual", price: "desde $200 por sesión" }
    ],
    fr: [
      { name: "Interprètes Professionnels", price: "à partir de 200$ par heure par langue" },
      { name: "Support Technique sur Site", price: "à partir de 150$ par jour" },
      { name: "Équipements Supplémentaires", price: "à partir de 100$ par ensemble" },
      { name: "Enregistrement et Montage", price: "à partir de 300$ par jour" },
      { name: "Formation Individuelle", price: "à partir de 200$ par session" }
    ],
    de: [
      { name: "Professionelle Dolmetscher", price: "ab 200$ pro Stunde pro Sprache" },
      { name: "Technischer Support vor Ort", price: "ab 150$ pro Tag" },
      { name: "Zusätzliche Ausrüstung", price: "ab 100$ pro Satz" },
      { name: "Aufzeichnung und Bearbeitung", price: "ab 300$ pro Tag" },
      { name: "Individuelle Schulung", price: "ab 200$ pro Sitzung" }
    ],
    zh: [
      { name: "专业口译员", price: "每小时每种语言起价200美元" },
      { name: "现场技术支持", price: "每天起价150美元" },
      { name: "额外设备", price: "每套起价100美元" },
      { name: "录制和编辑", price: "每天起价300美元" },
      { name: "个人培训", price: "每次会议起价200美元" }
    ],
    ar: [
      { name: "المترجمون الفوريون المحترفون", price: "من 200 دولار في الساعة لكل لغة" },
      { name: "الدعم الفني في الموقع", price: "من 150 دولار في اليوم" },
      { name: "معدات إضافية", price: "من 100 دولار لكل مجموعة" },
      { name: "التسجيل والمونتاج", price: "من 300 دولار في اليوم" },
      { name: "التدريب الفردي", price: "من 200 دولار لكل جلسة" }
    ]
  };

  const plans = plansData[language] || plansData.en;
  const additionalServices = additionalServicesData[language] || additionalServicesData.en;

  return (
    <div className="min-h-screen bg-white">
      <SEO
        title="Цены на синхронный перевод | VERSPEAK RSI Platform | Simultaneous Interpretation"
        description="Прозрачные цены на услуги синхронного перевода. RSI platform VERSPEAK для офлайн, онлайн и гибридных мероприятий. Simultaneous interpretation от 300$."
        keywords="цены, стоимость, синхронный перевод, simultaneous interpretation, RSI platform, тарифы"
        structuredData={structuredData}
      />
      
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-violet-900 via-purple-900 to-indigo-900 text-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              <ScrambleText text={language === 'en' ? "Transparent pricing for simultaneous interpretation" : language === 'ru' ? "Прозрачные цены на синхронный перевод" : language === 'es' ? "Precios transparentes para interpretación simultánea" : language === 'fr' ? "Prix transparents pour l'interprétation simultanée" : language === 'de' ? "Transparente Preisgestaltung für Simultandolmetschung" : language === 'zh' ? "同声传译的透明定价" : "الأسعار الشفافة للترجمة الفورية"} speed={25} />
            </h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto mb-8">
              {language === 'en' ? "Choose the right plan for your event. VERSPEAK RSI platform for events of any scale" : language === 'ru' ? "Выберите подходящий план для вашего мероприятия. RSI platform VERSPEAK для событий любого масштаба" : language === 'es' ? "Elige el plan adecuado para tu evento. Plataforma RSI VERSPEAK para eventos de cualquier escala" : language === 'fr' ? "Choisissez le plan approprié pour votre événement. Plateforme RSI VERSPEAK pour les événements de toute échelle" : language === 'de' ? "Wählen Sie den richtigen Plan für Ihre Veranstaltung. VERSPEAK RSI-Plattform für Veranstaltungen jeder Größe" : language === 'zh' ? "为您的活动选择合适的计划。VERSPEAK RSI平台适用于任何规模的活动" : "اختر الخطة المناسبة لحدثك. منصة VERSPEAK RSI للأحداث من أي حجم"}
            </p>
            <Link to={createPageUrl("Home") + "#quiz"}>
              <Button className="bg-white text-violet-900 hover:bg-gray-100 text-lg px-8 py-6">
                {language === 'en' ? "Calculate cost" : language === 'ru' ? "Рассчитать стоимость" : language === 'es' ? "Calcular costo" : language === 'fr' ? "Calculer le coût" : language === 'de' ? "Kosten berechnen" : language === 'zh' ? "计算成本" : "حساب التكلفة"}
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20 px-4 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto">
          <Breadcrumbs items={[{ label: language === 'en' ? "Pricing" : language === 'ru' ? "Цены" : language === 'es' ? "Precios" : language === 'fr' ? "Tarification" : language === 'de' ? "Preise" : language === 'zh' ? "定价" : "الأسعار" }]} />
          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`relative bg-white rounded-2xl shadow-xl overflow-hidden ${
                  plan.recommended ? "ring-4 ring-violet-600 scale-105" : ""
                }`}
              >
                {plan.recommended && (
                  <div className={`absolute top-0 right-0 bg-gradient-to-r ${plan.color} text-white px-6 py-2 text-sm font-bold rounded-bl-2xl`}>
                    {language === 'en' ? "POPULAR" : language === 'ru' ? "ПОПУЛЯРНЫЙ" : language === 'es' ? "POPULAR" : language === 'fr' ? "POPULAIRE" : language === 'de' ? "BELIEBT" : language === 'zh' ? "流行" : "شعبي"}
                  </div>
                )}
                
                <div className={`bg-gradient-to-r ${plan.color} p-8 text-white`}>
                  <h3 className="text-3xl font-bold mb-2">{plan.name}</h3>
                  <p className="text-white/90 mb-6">{plan.description}</p>
                  <div className="flex items-baseline">
                    <span className="text-5xl font-bold">{plan.price}</span>
                    <span className="text-2xl ml-2">{plan.currency}</span>
                  </div>
                  <p className="text-white/80 mt-2">{plan.period}</p>
                </div>

                <div className="p-8">
                  <ul className="space-y-4 mb-8">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <Link to={createPageUrl("Home") + "#quiz"}>
                    <Button 
                      className={`w-full ${
                        plan.recommended 
                          ? `bg-gradient-to-r ${plan.color} hover:opacity-90` 
                          : "bg-gray-900 hover:bg-gray-800"
                      } text-white`}
                    >
                      {language === 'en' ? "Get proposal" : language === 'ru' ? "Получить предложение" : language === 'es' ? "Obtener propuesta" : language === 'fr' ? "Obtenir une proposition" : language === 'de' ? "Angebot erhalten" : language === 'zh' ? "获取提案" : "احصل على اقتراح"}
                    </Button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              {language === 'en' ? "Additional Services" : language === 'ru' ? "Дополнительные услуги" : language === 'es' ? "Servicios Adicionales" : language === 'fr' ? "Services Supplémentaires" : language === 'de' ? "Zusätzliche Dienstleistungen" : language === 'zh' ? "额外服务" : "خدمات إضافية"}
            </h2>
            <p className="text-xl text-gray-600">
              {language === 'en' ? "Expand your event capabilities" : language === 'ru' ? "Расширьте возможности вашего мероприятия" : language === 'es' ? "Amplía las capacidades de tu evento" : language === 'fr' ? "Élargissez les capacités de votre événement" : language === 'de' ? "Erweitern Sie die Möglichkeiten Ihrer Veranstaltung" : language === 'zh' ? "扩展您的活动功能" : "وسّع إمكانيات حدثك"}
            </p>
          </motion.div>

          <div className="space-y-4">
            {additionalServices.map((service, index) => (
              <motion.div
                key={service.name}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex justify-between items-center p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
              >
                <span className="text-lg font-semibold text-gray-900">{service.name}</span>
                <span className="text-xl font-bold text-violet-600">{service.price}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              {language === 'en' ? "Frequently Asked Questions About Pricing" : language === 'ru' ? "Часто задаваемые вопросы о ценах" : language === 'es' ? "Preguntas Frecuentes Sobre Precios" : language === 'fr' ? "Questions Fréquemment Posées Sur Les Tarifs" : language === 'de' ? "Häufig Gestellte Fragen zur Preisgestaltung" : language === 'zh' ? "关于定价的常见问题" : "الأسئلة الشائعة حول التسعير"}
            </h2>
          </motion.div>

          <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-md">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {language === 'en' ? "What does the base price include?" : language === 'ru' ? "Что входит в базовую стоимость?" : language === 'es' ? "¿Qué incluye el precio base?" : language === 'fr' ? "Qu'est-ce que le prix de base inclut?" : language === 'de' ? "Was ist im Basispreis enthalten?" : language === 'zh' ? "基础价格包括什么?" : "ماذا يتضمن السعر الأساسي؟"}
              </h3>
              <p className="text-gray-700">
                {language === 'en' ? "The base price includes access to VERSPEAK RSI platform, technical support and standard features. Interpreter services are paid separately." : language === 'ru' ? "Базовая стоимость включает доступ к RSI platform VERSPEAK, техническую поддержку и стандартный набор функций. Услуги переводчиков оплачиваются отдельно." : language === 'es' ? "El precio base incluye acceso a la plataforma RSI VERSPEAK, soporte técnico y características estándar. Los servicios de intérpretes se pagan por separado." : language === 'fr' ? "Le prix de base comprend l'accès à la plateforme RSI VERSPEAK, le support technique et les fonctionnalités standard. Les services d'interprètes sont payés séparément." : language === 'de' ? "Der Basispreis beinhaltet den Zugriff auf die VERSPEAK RSI-Plattform, technischen Support und Standardfunktionen. Dolmetscherdienstleistungen werden separat bezahlt." : language === 'zh' ? "基础价格包括访问VERSPEAK RSI平台、技术支持和标准功能。口译员服务单独收费。" : "السعر الأساسي يشمل الوصول إلى منصة VERSPEAK RSI والدعم الفني والميزات القياسية. يتم دفع خدمات المترجمين الفوريين بشكل منفصل."}
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {language === 'en' ? "Are there discounts for long-term contracts?" : language === 'ru' ? "Есть ли скидки для долгосрочных контрактов?" : language === 'es' ? "¿Hay descuentos para contratos a largo plazo?" : language === 'fr' ? "Y a-t-il des remises pour les contrats à long terme?" : language === 'de' ? "Gibt es Rabatte für langfristige Verträge?" : language === 'zh' ? "长期合同有折扣吗?" : "هل هناك خصومات للعقود طويلة الأجل؟"}
              </h3>
              <p className="text-gray-700">
                {language === 'en' ? "Yes, we provide discounts up to 30% for clients with annual contracts or holding 10+ events per year." : language === 'ru' ? "Да, мы предоставляем скидки до 30% для клиентов, заключающих годовые контракты или проводящих более 10 мероприятий в год." : language === 'es' ? "Sí, ofrecemos descuentos de hasta 30% para clientes con contratos anuales o que realicen 10 o más eventos por año." : language === 'fr' ? "Oui, nous offrons des remises jusqu'à 30% pour les clients avec des contrats annuels ou qui organisent 10+ événements par an." : language === 'de' ? "Ja, wir gewähren Rabatte bis zu 30% für Kunden mit Jahresverträgen oder die 10+ Veranstaltungen pro Jahr durchführen." : language === 'zh' ? "是的，我们为年度合同或每年举办10场以上活动的客户提供高达30%的折扣。" : "نعم، نحن نقدم خصومات تصل إلى 30% للعملاء الذين لديهم عقود سنوية أو الذين ينظمون 10 أو أكثر من الأحداث سنويًا."}
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {language === 'en' ? "How is the final cost calculated?" : language === 'ru' ? "Как рассчитывается окончательная стоимость?" : language === 'es' ? "¿Cómo se calcula el costo final?" : language === 'fr' ? "Comment le coût final est-il calculé?" : language === 'de' ? "Wie wird die endgültige Kosten berechnet?" : language === 'zh' ? "最终成本如何计算?" : "كيف يتم حساب التكلفة النهائية؟"}
              </h3>
              <p className="text-gray-700">
                {language === 'en' ? "The final cost depends on the number of participants, language pairs, event duration and additional services. Use our calculator for accurate calculation." : language === 'ru' ? "Окончательная стоимость зависит от количества участников, языковых пар, продолжительности мероприятия и дополнительных услуг. Воспользуйтесь нашим калькулятором для точного расчета." : language === 'es' ? "El costo final depende del número de participantes, pares de idiomas, duración del evento y servicios adicionales. Utilice nuestro calculadora para un cálculo preciso." : language === 'fr' ? "Le coût final dépend du nombre de participants, des paires de langues, de la durée de l'événement et des services supplémentaires. Utilisez notre calculatrice pour un calcul précis." : language === 'de' ? "Die endgültigen Kosten hängen von der Teilnehmerzahl, den Sprachenpaaren, der Veranstaltungsdauer und zusätzlichen Dienstleistungen ab. Verwenden Sie unseren Kalkulator für genaue Berechnung." : language === 'zh' ? "最终成本取决于参与者数量、语言对、活动时长和额外服务。使用我们的计算器获得准确计算。" : "تعتمد التكلفة النهائية على عدد المشاركين وأزواج اللغات ومدة الحدث والخدمات الإضافية. استخدم حاسبتنا للحساب الدقيق."}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}