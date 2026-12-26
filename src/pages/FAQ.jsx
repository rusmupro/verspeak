import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import SEO from "@/components/SEO";
import ScrambleText from "@/components/ScrambleText";

export default function FAQ() {
  const [searchTerm, setSearchTerm] = useState("");
  const [openIndex, setOpenIndex] = useState(null);
  const [language, setLanguage] = useState("en");

  useEffect(() => {
    const handleLanguageChange = (event) => {
      setLanguage(event.detail);
    };
    window.addEventListener("languageChange", handleLanguageChange);
    const savedLanguage = localStorage.getItem("selectedLanguage");
    if (savedLanguage) setLanguage(savedLanguage);
    return () => window.removeEventListener("languageChange", handleLanguageChange);
  }, []);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Что такое RSI platform VERSPEAK?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "VERSPEAK — это платформа для удаленного синхронного перевода (Remote Simultaneous Interpretation). Она позволяет организовать профессиональный simultaneous interpretation для офлайн, онлайн и гибридных мероприятий любого масштаба."
        }
      }
    ]
  };

  const faqData = {
    en: [
      {
        name: "General Questions",
        questions: [
          { q: "What is VERSPEAK RSI platform?", a: "VERSPEAK is a Remote Simultaneous Interpretation platform. It allows you to organize professional simultaneous interpretation for offline, online and hybrid events of any scale without the need for traditional expensive equipment." },
          { q: "How is simultaneous interpretation different from consecutive?", a: "Simultaneous interpretation happens at the same time as the speaker's speech with a minimum delay of 2-3 seconds. Consecutive interpretation is performed in parts after each sentence or paragraph, which takes significantly more time." },
          { q: "What events is VERSPEAK suitable for?", a: "VERSPEAK RSI platform is suitable for any international events: conferences, summits, exhibitions, corporate meetings, online webinars, hybrid events and more. We have worked with events from 10 to 25,000+ participants." }
        ]
      },
      {
        name: "Technical Questions",
        questions: [
          { q: "What equipment do I need to use VERSPEAK?", a: "For listeners: a smartphone with VERSPEAK mobile app or a computer with a browser and headphones. For interpreters: a computer with good internet, professional headset, quiet room. For offline events we can provide additional equipment." },
          { q: "What internet speed is required?", a: "Minimum recommended speed: for listeners - 2 Mbps, for interpreters - 10 Mbps stable connection. For critical events we recommend wired connection or backup communication channel." },
          { q: "What to do if there are technical issues during the event?", a: "Our technical support team works 24/7. During the event there is always a dedicated specialist available. The platform has a system of automatic backup and connection recovery." },
          { q: "Can VERSPEAK be integrated with other platforms?", a: "Yes, VERSPEAK RSI platform integrates with popular platforms: Zoom, Microsoft Teams, YouTube Live, traditional audio equipment and online streaming systems." }
        ]
      },
      { name: "Interpreters", questions: [{ q: "Do you provide professional interpreters?", a: "Yes, we have a database of over 500 professional interpreters for simultaneous interpretation in 50+ languages. All specialists have experience in simultaneous interpretation and go through strict selection." }, { q: "Can I use my own interpreters?", a: "Of course! You can use your own interpreters with our RSI platform. We will provide them with necessary training and technical support." }, { q: "How many interpreters do I need for an event?", a: "For simultaneous interpretation the standard is a minimum of 2 interpreters per language pair, who alternate every 20-30 minutes. For longer events (4+ hours) you may need 3-4 interpreters per language." }] },
      { name: "Cost and Payment", questions: [{ q: "How much do simultaneous interpretation services cost?", a: "The cost depends on the type of event (offline/online/hybrid), number of participants, language pairs and duration. Platform base cost starts from $300 per event. Interpreter services from $200 per hour per language. Use our calculator for exact calculation." }, { q: "What payment methods do you accept?", a: "We accept bank transfers, credit cards and PayPal. For large contracts installment payments are possible." }, { q: "Are there hidden fees?", a: "No, we provide full price transparency. All additional services and their costs are discussed in advance in the commercial proposal." }] },
      { name: "Security and Privacy", questions: [{ q: "How secure is VERSPEAK RSI platform?", a: "We use end-to-end encryption for all audio streams. The platform complies with GDPR standards and has security certificates. Additional levels of protection are available for government and corporate events." }, { q: "Are event recordings saved?", a: "Recording is only done at your request and with your consent. All recordings are stored in a secure cloud with limited access and deleted after the agreed period." }, { q: "Do interpreters sign confidentiality agreements?", a: "Yes, all our interpreters sign NDA (non-disclosure agreement) before starting work. For particularly sensitive events interpreters with government clearance are available." }] }
    ],
    ru: [
      { name: "Общие вопросы", questions: [{ q: "Что такое RSI platform VERSPEAK?", a: "VERSPEAK — это платформа для удаленного синхронного перевода (Remote Simultaneous Interpretation). Она позволяет организовать профессиональный simultaneous interpretation для офлайн, онлайн и гибридных мероприятий любого масштаба без необходимости традиционного дорогостоящего оборудования." }, { q: "Чем синхронный перевод отличается от последовательного?", a: "Синхронный перевод (simultaneous interpretation) происходит одновременно с речью оратора с минимальной задержкой в 2-3 секунды. Последовательный перевод выполняется по частям после каждого предложения или абзаца, что занимает значительно больше времени." }, { q: "Для каких мероприятий подходит VERSPEAK?", a: "RSI platform VERSPEAK подходит для любых международных мероприятий: конференций, саммитов, выставок, корпоративных встреч, онлайн-вебинаров, гибридных событий и многого другого. Мы работали с мероприятиями от 10 до 25,000+ участников." }] },
      { name: "Технические вопросы", questions: [{ q: "Какое оборудование нужно для использования VERSPEAK?", a: "Для слушателей: смартфон с мобильным приложением VERSPEAK или компьютер с браузером и наушники. Для переводчиков: компьютер с хорошим интернетом, профессиональная гарнитура, тихое помещение. Для офлайн мероприятий можем предоставить дополнительное оборудование." }, { q: "Какая скорость интернета требуется?", a: "Минимальная рекомендуемая скорость: для слушателей — 2 Мбит/с, для переводчиков — 10 Мбит/с стабильного соединения. Для критичных мероприятий рекомендуем проводное подключение или резервный канал связи." }, { q: "Что делать при технических проблемах во время мероприятия?", a: "Наша служба технической поддержки работает 24/7. Во время мероприятия всегда доступен выделенный специалист. Платформа имеет систему автоматического резервирования и восстановления соединения." }, { q: "Можно ли интегрировать VERSPEAK с другими платформами?", a: "Да, RSI platform VERSPEAK интегрируется с популярными платформами: Zoom, Microsoft Teams, YouTube Live, традиционным звуковым оборудованием и системами онлайн-трансляций." }] },
      { name: "Переводчики", questions: [{ q: "Предоставляете ли вы профессиональных переводчиков?", a: "Да, у нас есть база из более чем 500 профессиональных переводчиков для синхронного перевода на 50+ языков. Все специалисты имеют опыт simultaneous interpretation и проходят строгий отбор." }, { q: "Могу ли я использовать своих переводчиков?", a: "Конечно! Вы можете использовать собственных переводчиков с нашей RSI platform. Мы предоставим им необходимое обучение и техническую поддержку." }, { q: "Сколько переводчиков нужно для мероприятия?", a: "Для синхронного перевода стандарт — минимум 2 переводчика на каждую языковую пару, которые сменяют друг друга каждые 20-30 минут. Для длительных мероприятий (4+ часа) может потребоваться 3-4 переводчика на язык." }] },
      { name: "Стоимость и оплата", questions: [{ q: "Сколько стоят услуги синхронного перевода?", a: "Стоимость зависит от типа мероприятия (офлайн/онлайн/гибрид), количества участников, языковых пар и продолжительности. Базовая стоимость платформы от 300$ за мероприятие. Услуги переводчиков от 200$ за час на язык. Воспользуйтесь нашим калькулятором для точного расчета." }, { q: "Какие способы оплаты вы принимаете?", a: "Мы принимаем банковские переводы, кредитные карты и PayPal. Для крупных контрактов возможна рассрочка платежа." }, { q: "Есть ли скрытые платежи?", a: "Нет, мы предоставляем полную прозрачность цен. Все дополнительные услуги и их стоимость оговариваются заранее в коммерческом предложении." }] },
      { name: "Безопасность и конфиденциальность", questions: [{ q: "Насколько безопасна RSI platform VERSPEAK?", a: "Мы используем end-to-end шифрование для всех аудиопотоков. Платформа соответствует стандартам GDPR и имеет сертификаты безопасности. Для правительственных и корпоративных мероприятий доступны дополнительные уровни защиты." }, { q: "Сохраняются ли записи мероприятий?", a: "Запись производится только по вашему запросу и с вашего согласия. Все записи хранятся в защищенном облаке с ограниченным доступом и удаляются по истечении согласованного срока." }, { q: "Подписывают ли переводчики соглашение о конфиденциальности?", a: "Да, все наши переводчики подписывают NDA (соглашение о неразглашении) перед началом работы. Для особо чувствительных мероприятий доступны переводчики с государственным допуском." }] }
    ],
    es: [
      { name: "Preguntas Generales", questions: [{ q: "¿Qué es la plataforma VERSPEAK RSI?", a: "VERSPEAK es una plataforma de Interpretación Remota Simultánea (RSI). Permite organizar interpretación simultánea profesional para eventos presenciales, en línea e híbridos de cualquier escala sin necesidad de equipo costoso tradicional." }, { q: "¿Cómo difiere la interpretación simultánea de la consecutiva?", a: "La interpretación simultánea ocurre al mismo tiempo que el discurso del orador con un retraso mínimo de 2-3 segundos. La interpretación consecutiva se realiza en partes después de cada oración o párrafo, lo que toma significativamente más tiempo." }, { q: "¿Para qué eventos es adecuado VERSPEAK?", a: "La plataforma VERSPEAK RSI es adecuada para cualquier evento internacional: conferencias, cumbres, ferias, reuniones corporativas, webinarios en línea, eventos híbridos y más. Hemos trabajado con eventos de 10 a 25,000+ participantes." }] },
      { name: "Preguntas Técnicas", questions: [{ q: "¿Qué equipo necesito para usar VERSPEAK?", a: "Para oyentes: un smartphone con la aplicación móvil VERSPEAK o una computadora con navegador y auriculares. Para intérpretes: una computadora con buena conexión a Internet, auriculares profesionales, una habitación tranquila. Para eventos presenciales podemos proporcionar equipo adicional." }, { q: "¿Qué velocidad de internet se requiere?", a: "Velocidad mínima recomendada: para oyentes - 2 Mbps, para intérpretes - 10 Mbps de conexión estable. Para eventos críticos recomendamos conexión por cable o canal de comunicación de respaldo." }, { q: "¿Qué hacer si hay problemas técnicos durante el evento?", a: "Nuestro equipo de soporte técnico trabaja 24/7. Durante el evento siempre hay un especialista dedicado disponible. La plataforma tiene un sistema de respaldo automático y recuperación de conexión." }, { q: "¿Se puede integrar VERSPEAK con otras plataformas?", a: "Sí, la plataforma VERSPEAK RSI se integra con plataformas populares: Zoom, Microsoft Teams, YouTube Live, equipo de audio tradicional y sistemas de transmisión en línea." }] },
      { name: "Intérpretes", questions: [{ q: "¿Proporcionan intérpretes profesionales?", a: "Sí, tenemos una base de datos de más de 500 intérpretes profesionales para interpretación simultánea en 50+ idiomas. Todos los especialistas tienen experiencia en interpretación simultánea y pasan una selección estricta." }, { q: "¿Puedo usar mis propios intérpretes?", a: "¡Por supuesto! Puede usar sus propios intérpretes con nuestra plataforma RSI. Les proporcionaremos la capacitación necesaria y soporte técnico." }, { q: "¿Cuántos intérpretes necesito para un evento?", a: "Para interpretación simultánea el estándar es un mínimo de 2 intérpretes por par de idiomas, que se alternan cada 20-30 minutos. Para eventos más largos (4+ horas) es posible que necesite 3-4 intérpretes por idioma." }] },
      { name: "Costo y Pago", questions: [{ q: "¿Cuánto cuesta la interpretación simultánea?", a: "El costo depende del tipo de evento (presencial/en línea/híbrido), número de participantes, pares de idiomas y duración. El costo base de la plataforma comienza desde $300 por evento. Servicios de intérpretes desde $200 por hora por idioma. Use nuestro calculadora para cálculo exacto." }, { q: "¿Qué métodos de pago aceptan?", a: "Aceptamos transferencias bancarias, tarjetas de crédito y PayPal. Para contratos grandes son posibles pagos en cuotas." }, { q: "¿Hay cargos ocultos?", a: "No, proporcionamos total transparencia de precios. Todos los servicios adicionales y sus costos se discuten con anticipación en la propuesta comercial." }] },
      { name: "Seguridad y Privacidad", questions: [{ q: "¿Qué tan segura es la plataforma VERSPEAK RSI?", a: "Utilizamos cifrado de extremo a extremo para todos los flujos de audio. La plataforma cumple con los estándares GDPR y tiene certificados de seguridad. Los niveles adicionales de protección están disponibles para eventos gubernamentales y corporativos." }, { q: "¿Se guardan las grabaciones de eventos?", a: "La grabación se realiza solo bajo su solicitud y consentimiento. Todas las grabaciones se almacenan en una nube segura con acceso limitado y se eliminan después del período acordado." }, { q: "¿Firman los intérpretes acuerdos de confidencialidad?", a: "Sí, todos nuestros intérpretes firman un NDA (acuerdo de no divulgación) antes de comenzar a trabajar. Para eventos particularmente sensibles hay intérpretes con autorización gubernamental disponibles." }] }
    ],
    fr: [
      { name: "Questions Générales", questions: [{ q: "Qu'est-ce que la plateforme VERSPEAK RSI?", a: "VERSPEAK est une plateforme d'Interprétation Simultanée Distante (RSI). Elle permet d'organiser une interprétation simultanée professionnelle pour les événements en présentiel, en ligne et hybrides de toute taille sans avoir besoin d'équipement coûteux traditionnel." }, { q: "Quelle est la différence entre l'interprétation simultanée et consécutive?", a: "L'interprétation simultanée se fait en même temps que le discours de l'orateur avec un délai minimum de 2-3 secondes. L'interprétation consécutive est effectuée par parties après chaque phrase ou paragraphe, ce qui prend considérablement plus de temps." }, { q: "Pour quels événements VERSPEAK est-il adapté?", a: "La plateforme VERSPEAK RSI est adaptée à tous les événements internationaux: conférences, sommets, salons, réunions d'entreprise, webinaires en ligne, événements hybrides et bien d'autres. Nous avons travaillé sur des événements de 10 à 25 000+ participants." }] },
      { name: "Questions Techniques", questions: [{ q: "Quel équipement ai-je besoin pour utiliser VERSPEAK?", a: "Pour les auditeurs: un smartphone avec l'application mobile VERSPEAK ou un ordinateur avec un navigateur et des écouteurs. Pour les interprètes: un ordinateur avec une bonne connexion Internet, un casque professionnel, une pièce tranquille. Pour les événements en présentiel, nous pouvons fournir un équipement supplémentaire." }, { q: "Quelle vitesse Internet est requise?", a: "Vitesse minimale recommandée: pour les auditeurs - 2 Mbps, pour les interprètes - 10 Mbps de connexion stable. Pour les événements critiques, nous recommandons une connexion filaire ou un canal de communication de secours." }, { q: "Que faire en cas de problèmes techniques pendant l'événement?", a: "Notre équipe d'assistance technique fonctionne 24h/24. Pendant l'événement, un spécialiste dédié est toujours disponible. La plateforme dispose d'un système de sauvegarde automatique et de récupération de connexion." }, { q: "Peut-on intégrer VERSPEAK à d'autres plateformes?", a: "Oui, la plateforme VERSPEAK RSI s'intègre avec des plateformes populaires: Zoom, Microsoft Teams, YouTube Live, équipement audio traditionnel et systèmes de diffusion en ligne." }] },
      { name: "Interprètes", questions: [{ q: "Fournissez-vous des interprètes professionnels?", a: "Oui, nous avons une base de données de plus de 500 interprètes professionnels pour l'interprétation simultanée dans 50+ langues. Tous les spécialistes ont une expérience en interprétation simultanée et passent une sélection rigoureuse." }, { q: "Puis-je utiliser mes propres interprètes?", a: "Bien sûr! Vous pouvez utiliser vos propres interprètes avec notre plateforme RSI. Nous leur fournirons la formation et le support technique nécessaires." }, { q: "Combien d'interprètes ai-je besoin pour un événement?", a: "Pour l'interprétation simultanée, la norme est un minimum de 2 interprètes par paire de langues, qui s'alternent toutes les 20-30 minutes. Pour les événements plus longs (4+ heures), vous pourriez avoir besoin de 3-4 interprètes par langue." }] },
      { name: "Coûts et Paiement", questions: [{ q: "Combien coûtent les services d'interprétation simultanée?", a: "Le coût dépend du type d'événement (présentiel/en ligne/hybride), du nombre de participants, des paires de langues et de la durée. Le coût de base de la plateforme commence à partir de 300$ par événement. Services d'interprètes à partir de 200$ par heure par langue. Utilisez notre calculatrice pour un calcul exact." }, { q: "Quels modes de paiement acceptez-vous?", a: "Nous acceptons les virements bancaires, les cartes de crédit et PayPal. Pour les grands contrats, les paiements échelonnés sont possibles." }, { q: "Y a-t-il des frais cachés?", a: "Non, nous offrons une transparence totale des prix. Tous les services supplémentaires et leurs coûts sont discutés à l'avance dans la proposition commerciale." }] },
      { name: "Sécurité et Confidentialité", questions: [{ q: "Quelle est la sécurité de la plateforme VERSPEAK RSI?", a: "Nous utilisons le chiffrement de bout en bout pour tous les flux audio. La plateforme est conforme aux normes GDPR et dispose de certificats de sécurité. Des niveaux de protection supplémentaires sont disponibles pour les événements gouvernementaux et d'entreprise." }, { q: "Les enregistrements d'événements sont-ils conservés?", a: "L'enregistrement n'est effectué que sur votre demande et avec votre consentement. Tous les enregistrements sont stockés dans un cloud sécurisé avec accès limité et supprimés après la période convenue." }, { q: "Les interprètes signent-ils des accords de confidentialité?", a: "Oui, tous nos interprètes signent un NDA (accord de non-divulgation) avant de commencer à travailler. Pour les événements particulièrement sensibles, des interprètes ayant une accréditation gouvernementale sont disponibles." }] }
    ],
    de: [
      { name: "Allgemeine Fragen", questions: [{ q: "Was ist die VERSPEAK RSI-Plattform?", a: "VERSPEAK ist eine Plattform für Remote Simultandolmetschung (RSI). Sie ermöglicht die Organisation einer professionellen Simultandolmetschung für Veranstaltungen vor Ort, online und hybrid von jeder Größe ohne Bedarf an traditioneller teurer Ausrüstung." }, { q: "Wie unterscheidet sich Simultandolmetschung von Konsekutivdolmetschung?", a: "Simultandolmetschung erfolgt gleichzeitig mit der Rede des Sprechers mit einer minimalen Verzögerung von 2-3 Sekunden. Konsekutivdolmetschung wird in Teilen nach jedem Satz oder Absatz durchgeführt, was deutlich mehr Zeit in Anspruch nimmt." }, { q: "Für welche Veranstaltungen ist VERSPEAK geeignet?", a: "Die VERSPEAK RSI-Plattform ist für alle internationalen Veranstaltungen geeignet: Konferenzen, Gipfel, Messen, Unternehmenstreffen, Online-Webinare, Hybrid-Veranstaltungen und mehr. Wir haben mit Veranstaltungen von 10 bis 25.000+ Teilnehmern gearbeitet." }] },
      { name: "Technische Fragen", questions: [{ q: "Welche Ausrüstung benötige ich, um VERSPEAK zu verwenden?", a: "Für Hörer: Ein Smartphone mit der VERSPEAK-Mobilanwendung oder ein Computer mit Browser und Kopfhörer. Für Dolmetscher: Ein Computer mit guter Internetverbindung, professionelles Headset, ruhiger Raum. Für Veranstaltungen vor Ort können wir zusätzliche Ausrüstung bereitstellen." }, { q: "Welche Internetgeschwindigkeit ist erforderlich?", a: "Empfohlene Mindestgeschwindigkeit: für Hörer - 2 Mbps, für Dolmetscher - 10 Mbps stabile Verbindung. Für kritische Veranstaltungen empfehlen wir Kabelverbindung oder Backup-Kommunikationskanal." }, { q: "Was tun bei technischen Problemen während der Veranstaltung?", a: "Unser technischer Support-Team arbeitet rund um die Uhr. Während der Veranstaltung ist immer ein dedizierter Spezialist verfügbar. Die Plattform verfügt über ein automatisches Backup- und Wiederherstellungssystem." }, { q: "Kann VERSPEAK mit anderen Plattformen integriert werden?", a: "Ja, die VERSPEAK RSI-Plattform integriert sich mit beliebten Plattformen: Zoom, Microsoft Teams, YouTube Live, traditioneller Audioausrüstung und Online-Streaming-Systemen." }] },
      { name: "Dolmetscher", questions: [{ q: "Stellen Sie professionelle Dolmetscher zur Verfügung?", a: "Ja, wir haben eine Datenbank mit über 500 professionellen Dolmetschern für Simultandolmetschung in 50+ Sprachen. Alle Fachleute haben Erfahrung in Simultandolmetschung und durchlaufen eine strenge Auswahl." }, { q: "Kann ich meine eigenen Dolmetscher verwenden?", a: "Natürlich! Sie können Ihre eigenen Dolmetscher mit unserer RSI-Plattform verwenden. Wir stellen ihnen die notwendige Schulung und technischen Support zur Verfügung." }, { q: "Wie viele Dolmetscher benötige ich für eine Veranstaltung?", a: "Für Simultandolmetschung ist der Standard mindestens 2 Dolmetscher pro Sprachenpaar, die sich alle 20-30 Minuten abwechseln. Für längere Veranstaltungen (4+ Stunden) benötigen Sie möglicherweise 3-4 Dolmetscher pro Sprache." }] },
      { name: "Kosten und Zahlung", questions: [{ q: "Wie viel kostet Simultandolmetschung?", a: "Die Kosten hängen von der Art der Veranstaltung (vor Ort/online/hybrid), der Teilnehmerzahl, den Sprachenpaaren und der Dauer ab. Die Basiskosten der Plattform beginnen ab 300$ pro Veranstaltung. Dolmetscherdienstleistungen ab 200$ pro Stunde pro Sprache. Verwenden Sie unseren Kalkulator für genaue Berechnung." }, { q: "Welche Zahlungsmethoden akzeptieren Sie?", a: "Wir akzeptieren Banküberweisung, Kreditkarten und PayPal. Für große Verträge sind Raten möglich." }, { q: "Gibt es versteckte Gebühren?", a: "Nein, wir bieten vollständige Preistransparenz. Alle zusätzlichen Dienstleistungen und deren Kosten werden im Voraus im Geschäftsangebot besprochen." }] },
      { name: "Sicherheit und Datenschutz", questions: [{ q: "Wie sicher ist die VERSPEAK RSI-Plattform?", a: "Wir verwenden eine Ende-zu-Ende-Verschlüsselung für alle Audio-Streams. Die Plattform erfüllt GDPR-Standards und verfügt über Sicherheitszertifikate. Zusätzliche Schutzebenen sind für Behörden- und Unternehmensveranstaltungen verfügbar." }, { q: "Werden Ereignisaufzeichnungen gespeichert?", a: "Die Aufzeichnung erfolgt nur auf Ihre Anfrage hin und mit Ihrer Zustimmung. Alle Aufzeichnungen werden in einer sicheren Cloud mit eingeschränktem Zugang gespeichert und nach dem vereinbarten Zeitraum gelöscht." }, { q: "Unterschreiben Dolmetscher Vertraulichkeitsvereinbarungen?", a: "Ja, alle unsere Dolmetscher unterzeichnen vor Arbeitsbeginn eine Geheimhaltungsvereinbarung (NDA). Für besonders sensible Veranstaltungen stehen Dolmetscher mit Regierungsgenehmigung zur Verfügung." }] }
    ],
    zh: [
      { name: "常见问题", questions: [{ q: "什么是VERSPEAK RSI平台?", a: "VERSPEAK是一个远程同声传译(RSI)平台。它允许为任何规模的线下、在线和混合形式活动组织专业的同声传译，无需传统的昂贵设备。" }, { q: "同声传译与连续传译有何不同?", a: "同声传译与演讲者的演讲同时进行，延迟最少为2-3秒。连续传译是在每个句子或段落后分部分进行的，这需要更多的时间。" }, { q: "VERSPEAK适用于哪些活动?", a: "VERSPEAK RSI平台适用于任何国际活动：会议、峰会、展览、公司会议、在线网研讨会、混合活动等。我们已与10到25,000+名参与者的活动合作。" }] },
      { name: "技术问题", questions: [{ q: "我需要什么设备才能使用VERSPEAK?", a: "对于听众：安装VERSPEAK移动应用的智能手机或带有浏览器的计算机和耳机。对于口译员：具有良好互联网的计算机、专业耳机、安静的房间。对于线下活动，我们可以提供其他设备。" }, { q: "需要什么网络速度?", a: "建议最低速度：听众 - 2 Mbps，口译员 - 10 Mbps稳定连接。对于关键活动，我们建议有线连接或备用通信渠道。" }, { q: "活动期间出现技术问题怎么办?", a: "我们的技术支持团队全天候工作。活动期间，总是有专门的专家可用。该平台具有自动备份和连接恢复系统。" }, { q: "VERSPEAK能否与其他平台集成?", a: "是的，VERSPEAK RSI平台与流行平台集成：Zoom、Microsoft Teams、YouTube Live、传统音频设备和在线流媒体系统。" }] },
      { name: "口译员", questions: [{ q: "你们提供专业口译员吗?", a: "是的，我们有超过500名专业口译员的数据库，可用于50多种语言的同声传译。所有专家都具有同声传译经验，并经过严格选拔。" }, { q: "我可以使用自己的口译员吗?", a: "当然可以！您可以在我们的RSI平台中使用自己的口译员。我们将为他们提供必要的培训和技术支持。" }, { q: "活动需要多少口译员?", a: "对于同声传译，标准是每种语言对至少2名口译员，每20-30分钟轮换一次。对于较长的活动(4小时以上)，每种语言可能需要3-4名口译员。" }] },
      { name: "费用和付款", questions: [{ q: "同声传译服务要多少钱?", a: "费用取决于活动类型(线下/在线/混合)、参与者数量、语言对和持续时间。平台基础费用从每个活动300美元起。口译员服务每种语言每小时200美元起。使用我们的计算器进行精确计算。" }, { q: "你们接受哪些付款方式?", a: "我们接受银行转账、信用卡和PayPal。对于大型合约，可以分期付款。" }, { q: "有隐藏费用吗?", a: "没有，我们提供完全的价格透明度。所有额外服务及其费用都在商业提案中提前讨论。" }] },
      { name: "安全和隐私", questions: [{ q: "VERSPEAK RSI平台有多安全?", a: "我们对所有音频流使用端到端加密。该平台符合GDPR标准并具有安全证书。政府和企业活动可获得额外保护级别。" }, { q: "活动记录是否被保存?", a: "仅在您的要求和同意下进行录制。所有录制均存储在具有有限访问权限的安全云中，并在约定期限后删除。" }, { q: "口译员是否签署保密协议?", a: "是的，所有口译员在开始工作前都签署保密协议(NDA)。对于特别敏感的活动，可获得具有政府许可的口译员。" }] }
    ],
    ar: [
      { name: "أسئلة عامة", questions: [{ q: "ما هي منصة VERSPEAK RSI?", a: "VERSPEAK هي منصة للترجمة الفورية عن بعد (RSI). تسمح بتنظيم ترجمة فورية احترافية للأحداث الحضورية والعبر الإنترنت والهجينة من أي حجم بدون الحاجة إلى معدات مكلفة تقليدية." }, { q: "كيف تختلف الترجمة الفورية عن الترجمة المتتالية?", a: "تحدث الترجمة الفورية في نفس الوقت مع كلام المتحدث بتأخير أدنى قدره 2-3 ثوان. يتم إجراء الترجمة المتتالية على دفعات بعد كل جملة أو فقرة، مما يستغرق وقتاً أطول بكثير." }, { q: "ما أنواع الأحداث المناسبة لـ VERSPEAK?", a: "منصة VERSPEAK RSI مناسبة لأي حدث دولي: مؤتمرات وقمم ومعارض واجتماعات شركات وندوات ويب عبر الإنترنت وأحداث هجينة وغيرها. عملنا مع أحداث تضم من 10 إلى 25,000+ مشارك." }] },
      { name: "أسئلة تقنية", questions: [{ q: "ما المعدات التي أحتاجها لاستخدام VERSPEAK?", a: "للمستمعين: هاتف ذكي مع تطبيق VERSPEAK الجوال أو جهاز كمبيوتر مع متصفح وسماعات رأس. للمترجمين الفوريين: جهاز كمبيوتر بإنترنت جيد وسماعة رأس احترافية وغرفة هادئة. للأحداث الحضورية يمكننا توفير معدات إضافية." }, { q: "ما سرعة الإنترنت المطلوبة?", a: "الحد الأدنى الموصى به: للمستمعين - 2 ميجابت/ثانية، للمترجمين الفوريين - 10 ميجابت/ثانية اتصال مستقر. للأحداث الحساسة نوصي بالاتصال السلكي أو قناة اتصال احتياطية." }, { q: "ماذا تفعل عند حدوث مشاكل تقنية أثناء الحدث?", a: "يعمل فريق الدعم التقني لدينا على مدار الساعة. أثناء الحدث يكون هناك دائماً متخصص مخصص متاح. تحتوي المنصة على نظام النسخ الاحتياطي التلقائي واستعادة الاتصال." }, { q: "هل يمكن دمج VERSPEAK مع منصات أخرى?", a: "نعم، منصة VERSPEAK RSI تتكامل مع المنصات الشهيرة: Zoom و Microsoft Teams و YouTube Live والمعدات الصوتية التقليدية وأنظمة البث المباشر عبر الإنترنت." }] },
      { name: "المترجمون الفوريون", questions: [{ q: "هل تقدمون مترجمين فوريين محترفين?", a: "نعم، لدينا قاعدة بيانات تضم أكثر من 500 مترجم فوري احترافي للترجمة الفورية في 50+ لغة. يمتلك جميع المتخصصين خبرة في الترجمة الفورية ويخضعون لاختيار صارم." }, { q: "هل يمكنني استخدام مترجمي الفوري الخاصين بي?", a: "بالتأكيد! يمكنك استخدام مترجميك الفوريين الخاصين مع منصة RSI الخاصة بنا. سنزودهم بالتدريب الضروري والدعم التقني." }, { q: "كم عدد المترجمين الفوريين الذين أحتاجهم للحدث?", a: "بالنسبة للترجمة الفورية، المعيار هو الحد الأدنى من مترجمين فوريين 2 لكل زوج لغة، يتناوبان كل 20-30 دقيقة. للأحداث الأطول (4+ ساعات) قد تحتاج إلى 3-4 مترجمين فوريين لكل لغة." }] },
      { name: "التكلفة والدفع", questions: [{ q: "كم تكلفة خدمات الترجمة الفورية?", a: "تعتمد التكلفة على نوع الحدث (حضوري/عبر الإنترنت/هجين) وعدد المشاركين وأزواج اللغات والمدة. تبدأ تكاليف المنصة الأساسية من 300 دولار لكل حدث. خدمات المترجمين الفوريين من 200 دولار في الساعة لكل لغة. استخدم حاسبتنا للحساب الدقيق." }, { q: "ما طرق الدفع التي تقبلونها?", a: "نقبل التحويلات البنكية وبطاقات الائتمان و PayPal. للعقود الكبيرة، من الممكن تقسيط السداد." }, { q: "هل هناك رسوم خفية?", a: "لا، نحن نوفر شفافية كاملة في الأسعار. يتم مناقشة جميع الخدمات الإضافية وتكاليفها مسبقاً في الاقتراح التجاري." }] },
      { name: "الأمان والخصوصية", questions: [{ q: "ما مدى أمان منصة VERSPEAK RSI?", a: "نستخدم التشفير من طرف إلى طرف لجميع تدفقات الصوت. تتوافق المنصة مع معايير GDPR وتحتوي على شهادات أمان. مستويات حماية إضافية متاحة للأحداث الحكومية والشركات." }, { q: "هل يتم حفظ تسجيلات الأحداث?", a: "يتم التسجيل فقط بناءً على طلبك وموافقتك. يتم تخزين جميع التسجيلات في السحابة الآمنة مع وصول محدود ويتم حذفها بعد الفترة المتفق عليها." }, { q: "هل يوقع المترجمون الفوريون اتفاقيات السرية?", a: "نعم، جميع مترجمينا الفوريين يوقعون اتفاقية عدم الإفشاء (NDA) قبل بدء العمل. للأحداث الحساسة بشكل خاص، هناك مترجمون فوريون لديهم ترخيص حكومي متاحون." }] }
    ]
  };

  const categories = faqData[language] || faqData.en;

  const filteredCategories = categories.map(category => ({
    ...category,
    questions: category.questions.filter(
      item =>
        item.q.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.a.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })).filter(category => category.questions.length > 0);

  return (
    <div className="min-h-screen bg-white">
      <SEO
        title="FAQ | Часто задаваемые вопросы о синхронном переводе VERSPEAK | RSI Platform"
        description="Ответы на частые вопросы о синхронном переводе, RSI platform VERSPEAK, simultaneous interpretation и организации мероприятий."
        keywords="FAQ, вопросы, ответы, синхронный перевод, simultaneous interpretation, RSI platform"
        structuredData={structuredData}
      />
      
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-violet-900 via-purple-900 to-indigo-900 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              <ScrambleText text={language === 'en' ? "Frequently Asked Questions" : language === 'ru' ? "Часто задаваемые вопросы" : language === 'es' ? "Preguntas Frecuentes" : language === 'fr' ? "Questions Fréquemment Posées" : language === 'de' ? "Häufig Gestellte Fragen" : language === 'zh' ? "常见问题" : "الأسئلة الشائعة"} speed={25} />
            </h1>
            <p className="text-xl md:text-2xl mb-8">
              {language === 'en' ? "Answers to popular questions about simultaneous interpretation and RSI platform" : language === 'ru' ? "Ответы на популярные вопросы о синхронном переводе и RSI platform" : language === 'es' ? "Respuestas a preguntas populares sobre interpretación simultánea y plataforma RSI" : language === 'fr' ? "Réponses aux questions populaires sur l'interprétation simultanée et la plateforme RSI" : language === 'de' ? "Antworten auf häufig gestellte Fragen zur Simultandolmetschung und RSI-Plattform" : language === 'zh' ? "关于同声传译和RSI平台的常见问题解答" : "إجابات على الأسئلة الشائعة حول الترجمة الفورية ومنصة RSI"}
            </p>
            
            <div className="relative max-w-2xl mx-auto">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                type="text"
                placeholder={language === 'en' ? "Search questions..." : language === 'ru' ? "Поиск по вопросам..." : language === 'es' ? "Buscar preguntas..." : language === 'fr' ? "Rechercher des questions..." : language === 'de' ? "Fragen durchsuchen..." : language === 'zh' ? "搜索问题..." : "البحث عن الأسئلة..."}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-12 py-6 text-lg text-gray-900"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">

          {filteredCategories.map((category, catIndex) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: catIndex * 0.1 }}
              className="mb-12"
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-6 border-l-4 border-violet-600 pl-4">
                {category.name}
              </h2>
              
              <div className="space-y-4">
                {category.questions.map((item, index) => {
                  const globalIndex = `${catIndex}-${index}`;
                  const isOpen = openIndex === globalIndex;
                  
                  return (
                    <div key={index} className="bg-white rounded-xl shadow-md overflow-hidden">
                      <button
                        onClick={() => setOpenIndex(isOpen ? null : globalIndex)}
                        className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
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
                            <div className="px-6 pb-4 text-gray-700 leading-relaxed">
                              {item.a}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          ))}

          {filteredCategories.length === 0 && (
           <div className="text-center py-12">
             <p className="text-xl text-gray-600">
               {language === 'en' ? "No questions found. Try changing your search query." : language === 'ru' ? "Вопросы не найдены. Попробуйте изменить поисковый запрос." : language === 'es' ? "No se encontraron preguntas. Intenta cambiar tu búsqueda." : language === 'fr' ? "Aucune question trouvée. Essayez de modifier votre recherche." : language === 'de' ? "Keine Fragen gefunden. Versuchen Sie, Ihre Suchanfrage zu ändern." : language === 'zh' ? "未找到问题。请尝试更改搜索查询。" : "لم يتم العثور على أسئلة. حاول تغيير استعلام البحث الخاص بك."}
             </p>
           </div>
          )}
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-gradient-to-br from-violet-50 to-purple-50 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              {language === 'en' ? "Didn't find the answer to your question?" : language === 'ru' ? "Не нашли ответ на свой вопрос?" : language === 'es' ? "¿No encontraste la respuesta a tu pregunta?" : language === 'fr' ? "Vous n'avez pas trouvé la réponse à votre question?" : language === 'de' ? "Haben Sie die Antwort auf Ihre Frage nicht gefunden?" : language === 'zh' ? "没有找到问题的答案?" : "لم تجد إجابة على سؤالك؟"}
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              {language === 'en' ? "Contact us and our specialists will help you" : language === 'ru' ? "Свяжитесь с нами, и наши специалисты помогут вам" : language === 'es' ? "Contáctanos y nuestros especialistas te ayudarán" : language === 'fr' ? "Contactez-nous et nos spécialistes vous aideront" : language === 'de' ? "Kontaktieren Sie uns und unsere Spezialisten helfen Ihnen" : language === 'zh' ? "联系我们，我们的专家将帮助您" : "تواصل معنا وسيساعدك اختصاصيونا"}
            </p>
            <a
              href="mailto:info@verspeak.com"
              className="inline-block bg-violet-600 hover:bg-violet-700 text-white font-semibold px-8 py-4 rounded-lg transition-colors"
            >
              {language === 'en' ? "Ask a question" : language === 'ru' ? "Задать вопрос" : language === 'es' ? "Hacer una pregunta" : language === 'fr' ? "Poser une question" : language === 'de' ? "Eine Frage stellen" : language === 'zh' ? "提出问题" : "اسأل سؤال"}
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}