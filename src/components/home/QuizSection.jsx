import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowRight, ArrowLeft, CheckCircle2, Plus, X, Download, MapPin, Monitor, Blend } from "lucide-react";
import LocationAutocomplete from "../quiz/LocationAutocomplete";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import ScrambleText from "@/components/ScrambleText";
import { getTranslation } from "@/components/localization";
import { quizLeadInput, submitVerspeakLead } from "@/lib/leadCenter";

const languages = [
  "English", "Russian", "Spanish", "French", "German", "Chinese", "Arabic", 
  "Japanese", "Korean", "Italian", "Portuguese", "Turkish", "Hindi"
];

export default function QuizSection() {
  const [language, setLanguage] = useState(() => localStorage.getItem('selectedLanguage') || "en");
  const [isDownloading, setIsDownloading] = useState(false);
  const [isSent, setIsSent] = useState(false);

  useEffect(() => {
    const handleLanguageChange = (event) => {
      setLanguage(event.detail);
    };
    window.addEventListener('languageChange', handleLanguageChange);
    return () => window.removeEventListener('languageChange', handleLanguageChange);
  }, []);

  const [step, setStep] = useState(() => {
    const saved = localStorage.getItem('quizStep');
    return saved ? parseInt(saved) : 0;
  });
  const [formData, setFormData] = useState(() => {
    const saved = localStorage.getItem('quizFormData');
    return saved ? JSON.parse(saved) : {
      eventType: "",
      country: "",
      city: "",
      eventDays: [{ date: "", startTime: "", endTime: "" }],
      eventTopic: "",
      participants: "",
      sourceLanguage: "",
      targetLanguages: [],
      needInterpreters: "",
      contactName: "",
      contactEmail: "",
      contactPhone: "",
    };
  });

  const { data: pricingData } = useQuery({
    queryKey: ['quizPricing'],
    queryFn: async () => {
      const list = await base44.entities.QuizPricing.list();
      return list || [];
    }
  });

  useEffect(() => {
    localStorage.setItem('quizStep', step.toString());
    localStorage.setItem('quizFormData', JSON.stringify(formData));
  }, [step, formData]);

  const updateField = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const goToStep = (targetStep) => {
    if (targetStep <= step || isStepCompleted(targetStep - 1)) {
      setStep(targetStep);
    }
  };

  const isStepCompleted = (stepIndex) => {
    switch(stepIndex) {
      case 0: return formData.eventType;
      case 1: return formData.country && formData.city;
      case 2: return formData.eventDays.every(day => day.date && day.startTime && day.endTime);
      case 3: return formData.eventTopic && formData.participants;
      case 4: return formData.sourceLanguage && formData.targetLanguages.length > 0;
      case 5: return formData.needInterpreters;
      case 6: return formData.contactName && formData.contactEmail && formData.contactPhone;
      default: return false;
    }
  };

  const updateDay = (index, field, value) => {
    setFormData(prev => ({
      ...prev,
      eventDays: prev.eventDays.map((day, i) => 
        i === index ? { ...day, [field]: value } : day
      )
    }));
  };

  const addDay = () => {
    setFormData(prev => ({
      ...prev,
      eventDays: [...prev.eventDays, { date: "", startTime: "", endTime: "" }]
    }));
  };

  const removeDay = (index) => {
    if (formData.eventDays.length > 1) {
      setFormData(prev => ({
        ...prev,
        eventDays: prev.eventDays.filter((_, i) => i !== index)
      }));
    }
  };

  const toggleTargetLanguage = (lang) => {
    setFormData(prev => ({
      ...prev,
      targetLanguages: prev.targetLanguages.includes(lang)
        ? prev.targetLanguages.filter(l => l !== lang)
        : [...prev.targetLanguages, lang]
    }));
  };

  const calculateDuration = () => {
    return formData.eventDays.reduce((total, day) => {
      if (!day.date || !day.startTime || !day.endTime) return total;
      const start = new Date(`${day.date}T${day.startTime}`);
      const end = new Date(`${day.date}T${day.endTime}`);
      const hours = (end - start) / (1000 * 60 * 60);
      return total + Math.max(0, hours);
    }, 0);
  };

  const getCurrency = () => {
    const currencyMap = {
      "Россия": "₽",
      "США": "$",
      "Германия": "€",
      "Франция": "€",
      "Испания": "€",
      "Италия": "€",
      "Нидерланды": "€",
      "Бельгия": "€",
      "Австрия": "€",
      "Финляндия": "€",
      "Великобритания": "£",
      "Швейцария": "CHF",
      "Япония": "¥",
      "Китай": "¥",
      "Индия": "₹",
    };
    return currencyMap[formData.country] || "$";
  };

  const calculatePrice = () => {
    const pricingList = Array.isArray(pricingData) ? pricingData : [];
    const pricing = pricingList.find(p => p.language === language) || pricingList[0] || {
      offline_base_price: 500,
      online_base_price: 300,
      hybrid_base_price: 400,
      interpreter_cost_per_hour_per_language: 200,
      large_event_multiplier: 1.5,
      large_event_threshold: 100
    };

    const basePrice = formData.eventType === "offline" 
      ? pricing.offline_base_price 
      : formData.eventType === "online" 
      ? pricing.online_base_price 
      : pricing.hybrid_base_price;

    const participantCount = parseInt(formData.participants?.split('-')[0]) || 0;
    const participantMultiplier = participantCount > pricing.large_event_threshold 
      ? pricing.large_event_multiplier 
      : 1;

    const durationHours = calculateDuration();
    const languagePairs = formData.targetLanguages.length;
    const interpreterCost = formData.needInterpreters === "yes" 
      ? languagePairs * pricing.interpreter_cost_per_hour_per_language * durationHours 
      : 0;
    
    return Math.round((basePrice + interpreterCost) * participantMultiplier);
  };

  const handleSendToTelegram = async () => {
    try {
      const quizData = {
        eventType: formData.eventType,
        country: formData.country,
        city: formData.city,
        eventDays: formData.eventDays,
        duration: calculateDuration().toFixed(1),
        eventTopic: formData.eventTopic,
        participants: formData.participants,
        sourceLanguage: formData.sourceLanguage,
        targetLanguages: formData.targetLanguages,
        needInterpreters: formData.needInterpreters,
        price: calculatePrice(),
        currency: getCurrency(),
        contactName: formData.contactName,
        contactEmail: formData.contactEmail,
        contactPhone: formData.contactPhone
      };

      await submitVerspeakLead(quizLeadInput(quizData));
      setIsSent(true);
    } catch (error) {
      console.error('Error:', error);
      alert(language === 'ru' ? 'Ошибка отправки' : language === 'es' ? 'Error de envío' : language === 'fr' ? 'Erreur d\'envoi' : language === 'de' ? 'Fehler beim Senden' : language === 'zh' ? '发送错误' : language === 'ar' ? 'خطأ في الإرسال' : 'Send error');
    }
  };

  const handleDownloadPdf = async () => {
    setIsDownloading(true);
    try {
      const quizData = {
        eventType: formData.eventType,
        country: formData.country,
        city: formData.city,
        eventDays: formData.eventDays,
        duration: calculateDuration().toFixed(1),
        eventTopic: formData.eventTopic,
        participants: formData.participants,
        sourceLanguage: formData.sourceLanguage,
        targetLanguages: formData.targetLanguages,
        needInterpreters: formData.needInterpreters,
        price: calculatePrice(),
        currency: getCurrency(),
        contactName: formData.contactName,
        contactEmail: formData.contactEmail,
        contactPhone: formData.contactPhone
      };

      // Send the estimate request to the owner's shared lead center.
      await submitVerspeakLead(quizLeadInput(quizData));

      // Generate and download PDF
      const response = await fetch(`/api/functions/generateQuizPdf`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ quizData })
      });
      
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'verspeak-estimate.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setIsDownloading(false);
    }
  };

  const getPopularTopics = () => {
    const topicsMap = {
      en: ["Medicine", "Technology", "Business", "Law", "Education", "Science"],
      es: ["Medicina", "Tecnología", "Negocios", "Derecho", "Educación", "Ciencia"],
      fr: ["Médecine", "Technologie", "Affaires", "Droit", "Éducation", "Science"],
      de: ["Medizin", "Technologie", "Geschäft", "Recht", "Bildung", "Wissenschaft"],
      zh: ["医学", "技术", "商业", "法律", "教育", "科学"],
      ru: ["Медицина", "Технологии", "Бизнес", "Юриспруденция", "Образование", "Наука"],
      ar: ["الطب", "التكنولوجيا", "الأعمال", "القانون", "التعليم", "العلوم"]
    };
    return topicsMap[language] || topicsMap.en;
  };

  const getDateFormat = () => {
    const formatMap = {
      en: "mm/dd/yyyy",
      es: "dd/mm/yyyy",
      fr: "dd/mm/yyyy",
      de: "dd.mm.yyyy",
      zh: "yyyy-mm-dd",
      ru: "дд.мм.гггг",
      ar: "dd/mm/yyyy"
    };
    return formatMap[language] || "mm/dd/yyyy";
  };

  const popularTopics = getPopularTopics();

  const steps = [
    {
      title: getTranslation(language, "quizEventType"),
      content: (
        <div className="space-y-4">
          <p className="text-gray-600 mb-6">{getTranslation(language, "quizEventTypeQuestion")}</p>
          <div className="grid gap-4">
            {[
              { value: "offline", label: getTranslation(language, "quizOfflineLabel"), desc: getTranslation(language, "quizOfflineDesc"), icon: MapPin },
              { value: "online", label: getTranslation(language, "quizOnlineLabel"), desc: getTranslation(language, "quizOnlineDesc"), icon: Monitor },
              { value: "hybrid", label: getTranslation(language, "quizHybridLabel"), desc: getTranslation(language, "quizHybridDesc"), icon: Blend }
            ].map(option => {
              const Icon = option.icon;
              return (
                <button
                  key={option.value}
                  onClick={() => {
                    updateField("eventType", option.value);
                    setStep(1);
                  }}
                  className={`p-6 rounded-xl border-2 text-left transition-all hover:scale-105 ${
                    formData.eventType === option.value
                      ? "border-violet-600 bg-violet-50"
                      : "border-gray-200 hover:border-violet-300"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <Icon className="w-10 h-10 text-violet-600 flex-shrink-0" />
                    <div>
                      <div className="font-semibold text-lg mb-1">{option.label}</div>
                      <div className="text-sm text-gray-600">{option.desc}</div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )
    },
    {
      title: getTranslation(language, "quizLocation"),
      content: (
        <div className="space-y-4">
          <p className="text-gray-600">{getTranslation(language, "quizLocationQuestion")}</p>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">{getTranslation(language, "quizCountry")}</label>
            <LocationAutocomplete
              type="country"
              value={formData.country}
              onChange={(value) => updateField("country", value)}
              placeholder={getTranslation(language, "quizSelectCountry")}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">{getTranslation(language, "quizCity")}</label>
            <LocationAutocomplete
              type="city"
              value={formData.city}
              onChange={(value) => updateField("city", value)}
              placeholder={getTranslation(language, "quizSelectCity")}
              selectedCountry={formData.country}
            />
          </div>
        </div>
      )
    },
    {
      title: getTranslation(language, "quizDateTime"),
      content: (
        <div className="space-y-4">
          <p className="text-gray-600">{getTranslation(language, "quizDateTimeQuestion")}</p>
          {formData.eventDays.map((day, index) => (
            <div key={index} className="bg-gray-50 p-4 rounded-lg space-y-4 relative">
              {formData.eventDays.length > 1 && (
                 <button
                   onClick={() => removeDay(index)}
                   className="absolute top-2 right-2 text-gray-400 hover:text-red-600 transition-colors"
                 >
                   <X className="w-5 h-5" />
                 </button>
               )}
              <p className="font-medium text-gray-900">{getTranslation(language, "quizDay")} {index + 1}</p>
              <div className="grid grid-cols-3 gap-4">
                 <div>
                   <label className="block text-sm font-medium text-gray-700 mb-2">{getTranslation(language, "quizDate")}</label>
                  <Input
                    type="date"
                    value={day.date}
                    onChange={(e) => updateDay(index, "date", e.target.value)}
                    placeholder={getDateFormat()}
                    className="w-full"
                  />
                 </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">{getTranslation(language, "quizTimeFrom")}</label>
                  <Input
                    type="time"
                    value={day.startTime}
                    onChange={(e) => updateDay(index, "startTime", e.target.value)}
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">{getTranslation(language, "quizTimeTo")}</label>
                  <Input
                    type="time"
                    value={day.endTime}
                    onChange={(e) => updateDay(index, "endTime", e.target.value)}
                    className="w-full"
                  />
                </div>
              </div>
            </div>
          ))}
          
          <Button
             variant="outline"
             onClick={addDay}
             className="w-full gap-2"
           >
             <Plus className="w-4 h-4" />
             {getTranslation(language, "quizAddDay")}
           </Button>

           {calculateDuration() > 0 && (
             <div className="bg-violet-50 p-4 rounded-lg">
               <p className="text-sm text-gray-700">
                 {getTranslation(language, "quizTotalDuration")}: <span className="font-semibold">{calculateDuration().toFixed(1)} h</span>
               </p>
             </div>
           )}
        </div>
      )
    },
    {
      title: getTranslation(language, "quizAboutEvent"),
      content: (
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">{getTranslation(language, "quizEventTopic")}</label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-4">
              {popularTopics.map((topic) => (
                <button
                  key={topic}
                  onClick={() => updateField("eventTopic", topic)}
                  className={`p-3 rounded-lg border-2 transition-all text-sm ${
                    formData.eventTopic === topic
                      ? "border-violet-600 bg-violet-50 text-violet-900"
                      : "border-gray-200 hover:border-violet-300 text-gray-700"
                  }`}
                >
                  {topic}
                </button>
              ))}
            </div>
            <Textarea
              placeholder={getTranslation(language, "quizEventTopicPlaceholder")}
              value={popularTopics.includes(formData.eventTopic) ? "" : formData.eventTopic}
              onChange={(e) => updateField("eventTopic", e.target.value)}
              className="w-full h-24"
            />
            </div>
            <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">{getTranslation(language, "quizParticipants")}</label>
            <Select value={formData.participants} onValueChange={(value) => updateField("participants", value)}>
              <SelectTrigger>
                <SelectValue placeholder={getTranslation(language, "quizParticipantsPlaceholder")} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="10-50">{getTranslation(language, "quizParticipants1")}</SelectItem>
                <SelectItem value="50-100">{getTranslation(language, "quizParticipants2")}</SelectItem>
                <SelectItem value="100-300">{getTranslation(language, "quizParticipants3")}</SelectItem>
                <SelectItem value="300+">{getTranslation(language, "quizParticipants4")}</SelectItem>
              </SelectContent>
            </Select>
            </div>
        </div>
      )
    },
    {
      title: getTranslation(language, "quizLanguages"),
      content: (
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">{getTranslation(language, "quizSourceLanguage")}</label>
            <Select value={formData.sourceLanguage} onValueChange={(value) => updateField("sourceLanguage", value)}>
              <SelectTrigger>
                 <SelectValue placeholder={getTranslation(language, "quizSelectLanguage")} />
              </SelectTrigger>
              <SelectContent>
                 {languages.map(lang => (
                   <SelectItem key={lang} value={lang}>{lang}</SelectItem>
                 ))}
              </SelectContent>
            </Select>
          </div>
          <div>
             <label className="block text-sm font-medium text-gray-700 mb-3">
               {getTranslation(language, "quizTargetLanguages")}
             </label>
            <div className="grid grid-cols-2 gap-3">
              {languages.filter(l => l !== formData.sourceLanguage).map(lang => (
                <button
                  key={lang}
                  onClick={() => toggleTargetLanguage(lang)}
                  className={`p-3 rounded-lg border-2 text-sm transition-all ${
                    formData.targetLanguages.includes(lang)
                      ? "border-violet-600 bg-violet-50 text-violet-700"
                      : "border-gray-200 hover:border-violet-300"
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>
          </div>
        </div>
      )
    },
    {
      title: getTranslation(language, "quizInterpreters"),
      content: (
        <div className="space-y-4">
          <p className="text-gray-600 mb-6">{getTranslation(language, "quizInterpretersQuestion")}</p>
          <div className="grid gap-4">
            {[
              { value: "yes", label: getTranslation(language, "quizInterpretersYes"), desc: getTranslation(language, "quizInterpretersYesDesc") },
              { value: "no", label: getTranslation(language, "quizInterpretersNo"), desc: getTranslation(language, "quizInterpretersNoDesc") }
            ].map(option => (
              <button
                key={option.value}
                onClick={() => updateField("needInterpreters", option.value)}
                className={`p-6 rounded-xl border-2 text-left transition-all ${
                  formData.needInterpreters === option.value
                    ? "border-violet-600 bg-violet-50"
                    : "border-gray-200 hover:border-violet-300"
                }`}
              >
                <div className="font-semibold text-lg mb-1">{option.label}</div>
                <div className="text-sm text-gray-600">{option.desc}</div>
              </button>
            ))}
          </div>
        </div>
      )
    },
    {
      title: getTranslation(language, "quizContactInfo"),
      content: (
        <div className="space-y-6">
          <div className="bg-violet-50 p-6 rounded-xl border border-violet-200 mb-6">
             <p className="text-lg text-gray-800 leading-relaxed">
               {getTranslation(language, "quizEstimatedPrice")}{" "}
               <span className="font-bold text-violet-700">{calculatePrice()} {getCurrency()}</span>
             </p>
             <p className="text-sm text-gray-600 mt-3">
               {getTranslation(language, "quizContactNote")}
             </p>
          </div>

          <div>
             <label className="block text-sm font-medium text-gray-700 mb-2">{getTranslation(language, "quizName")}</label>
             <Input
               value={formData.contactName}
               onChange={(e) => updateField("contactName", e.target.value)}
               placeholder={getTranslation(language, "quizNamePlaceholder")}
               className="w-full"
             />
          </div>
          <div>
             <label className="block text-sm font-medium text-gray-700 mb-2">{getTranslation(language, "quizEmail")}</label>
             <Input
               type="email"
               value={formData.contactEmail}
               onChange={(e) => updateField("contactEmail", e.target.value)}
               placeholder={getTranslation(language, "quizEmailPlaceholder")}
               className="w-full"
             />
          </div>
          <div>
             <label className="block text-sm font-medium text-gray-700 mb-2">{getTranslation(language, "quizPhone")}</label>
             <Input
               type="tel"
               value={formData.contactPhone}
               onChange={(e) => updateField("contactPhone", e.target.value)}
               placeholder={getTranslation(language, "quizPhonePlaceholder")}
               className="w-full"
             />
          </div>

          <div className="text-center pt-4 text-gray-600">
             <p className="text-sm">
               {getTranslation(language, "quizFillAndSend")}
             </p>
          </div>
        </div>
      )
    },
    {
      title: getTranslation(language, "quizOffer"),
      content: (
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-violet-50 to-purple-50 p-8 rounded-2xl border border-violet-200">
             <div className="flex items-center gap-3 mb-6">
               <CheckCircle2 className="w-8 h-8 text-green-600" />
               <h3 className="text-2xl font-bold text-gray-900">{getTranslation(language, "quizThankYou")}</h3>
             </div>

             <div className="space-y-4 mb-6">
               <div className="bg-white p-4 rounded-lg">
                 <p className="text-sm text-gray-600 mb-1">{getTranslation(language, "quizEventTypeLabel")}</p>
                 <p className="font-semibold text-gray-900 capitalize">{formData.eventType}</p>
               </div>

               <div className="bg-white p-4 rounded-lg">
                 <p className="text-sm text-gray-600 mb-1">{getTranslation(language, "quizLocationLabel")}</p>
                 <p className="font-semibold text-gray-900">{formData.city}, {formData.country}</p>
               </div>

               <div className="bg-white p-4 rounded-lg">
                 <p className="text-sm text-gray-600 mb-2">{getTranslation(language, "quizDatesLabel")}</p>
                {formData.eventDays.map((day, index) => (
                  <p key={index} className="font-semibold text-gray-900 mb-1">
                    {new Date(day.date).toLocaleDateString(language === 'ru' ? 'ru-RU' : language === 'ar' ? 'ar-SA' : 'en-US')}: {day.startTime} - {day.endTime}
                  </p>
                ))}
                <p className="text-gray-600 text-sm mt-2">
                  {language === 'ru' ? 'Общая продолжительность' : language === 'es' ? 'Duración total' : language === 'fr' ? 'Durée totale' : language === 'de' ? 'Gesamtdauer' : language === 'zh' ? '总时长' : language === 'ar' ? 'المدة الإجمالية' : 'Total duration'}: {calculateDuration().toFixed(1)} {language === 'ru' ? 'ч.' : 'h'}
                </p>
              </div>
              <div className="bg-white p-4 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">{getTranslation(language, "quizTranslationLanguages")}</p>
                <p className="font-semibold text-gray-900">
                  {formData.sourceLanguage} → {formData.targetLanguages.join(", ")}
                </p>
              </div>
              <div className="bg-white p-4 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">{getTranslation(language, "quizParticipantsLabel")}</p>
                <p className="font-semibold text-gray-900">{formData.participants}</p>
              </div>
              </div>

              <div className="bg-violet-600 text-white p-6 rounded-xl mb-6">
              <p className="text-sm opacity-90 mb-2">{getTranslation(language, "quizEstimatedCost")}</p>
              <p className="text-4xl font-bold">{calculatePrice()} {getCurrency()}</p>
              <p className="text-sm opacity-75 mt-2">{getTranslation(language, "quizFinalPriceNote")}</p>
              </div>

              <div className="text-sm text-gray-600 space-y-2">
              <p><strong>{getTranslation(language, "quizIncluded")}</strong></p>
              <ul className="list-disc list-inside space-y-1 ml-2">
                <li>{getTranslation(language, "quizIncludedPlatform")}</li>
                <li>{getTranslation(language, "quizIncludedSupport")}</li>
                <li>{getTranslation(language, "quizIncludedSetup")}</li>
                {formData.needInterpreters === "yes" && <li>{getTranslation(language, "quizIncludedInterpreters")}</li>}
              </ul>
              </div>
              </div>

              <div className="flex justify-center">
              <Button
              onClick={handleDownloadPdf}
              disabled={isDownloading}
              className="bg-violet-600 hover:bg-violet-700 gap-2"
              >
              <Download className="w-4 h-4" />
              {isDownloading ? (language === 'ru' ? 'Загрузка...' : language === 'es' ? 'Descargando...' : language === 'fr' ? 'Téléchargement...' : language === 'de' ? 'Wird heruntergeladen...' : language === 'zh' ? '下载中...' : language === 'ar' ? 'جاري التحميل...' : 'Downloading...') : getTranslation(language, "quizDownloadPdf")}
              </Button>
              </div>

              <p className="text-center text-gray-600">
              {getTranslation(language, "quizManagerContact")}
              </p>
        </div>
      )
    }
  ];

  const canProceed = () => {
    switch(step) {
      case 0: return formData.eventType;
      case 1: return formData.country && formData.city;
      case 2: return formData.eventDays.every(day => day.date && day.startTime && day.endTime);
      case 3: return formData.eventTopic && formData.participants;
      case 4: return formData.sourceLanguage && formData.targetLanguages.length > 0;
      case 5: return formData.needInterpreters;
      case 6: return formData.contactName && formData.contactEmail && formData.contactPhone;
      default: return true;
    }
  };

  return (
    <section id="quiz" className="py-24 bg-gradient-to-b from-white to-violet-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-purple-600 mb-4">
            {getTranslation(language, "quizTitle")}
          </h2>
          <p className="text-lg text-gray-600">
            {getTranslation(language, "quizSubtitle")}
          </p>
        </motion.div>

        <div className="bg-white rounded-2xl shadow-xl p-8 lg:p-12">
          {/* Progress Bar with clickable steps */}
          {step < steps.length - 1 && (
            <div className="mb-8">
              <div className="overflow-x-auto pb-2">
                <div className="flex items-center min-w-max mb-4">
                  {steps.slice(0, -1).map((s, index) => (
                    <div key={index} className="flex items-center">
                      <button
                        onClick={() => goToStep(index)}
                        disabled={index > step && !isStepCompleted(index - 1)}
                        className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-all flex-shrink-0 ${
                          index < step 
                            ? 'bg-violet-600 text-white cursor-pointer hover:bg-violet-700' 
                            : index === step 
                            ? 'bg-violet-600 text-white ring-4 ring-violet-200'
                            : isStepCompleted(index - 1)
                            ? 'bg-gray-300 text-gray-600 cursor-pointer hover:bg-gray-400'
                            : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                        }`}
                      >
                        {index < step ? <CheckCircle2 className="w-4 h-4" /> : index + 1}
                      </button>
                      {index < steps.length - 2 && (
                        <div className={`w-12 h-1 mx-2 rounded transition-all flex-shrink-0 ${
                          index < step ? 'bg-violet-600' : 'bg-gray-200'
                        }`} />
                      )}
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex justify-between text-xs text-gray-500 mb-2">
                <span>{getTranslation(language, "quizStepOf")} {step + 1} {getTranslation(language, "quizStepOf")} {steps.length - 1}</span>
                <span>{Math.round(((step + 1) / (steps.length - 1)) * 100)}%</span>
              </div>
            </div>
          )}

          {/* Step Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ 
                duration: 0.4,
                ease: [0.4, 0, 0.2, 1]
              }}
            >
              <motion.h3 
                className="text-2xl font-bold text-gray-900 mb-6"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                {steps[step].title}
              </motion.h3>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                {steps[step].content}
              </motion.div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex justify-between mt-8">
            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={() => setStep(step - 1)}
                disabled={step === 0}
                className="gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                {getTranslation(language, "quizPrevious")}
              </Button>

              {step === steps.length - 1 && (
                <Button
                  onClick={handleSendToTelegram}
                  className={`bg-green-600 hover:bg-green-700 gap-2 px-8 ${!isSent ? 'animate-pulse' : ''}`}
                >
                  {language === 'ru' ? 'Отправить' : language === 'es' ? 'Enviar' : language === 'fr' ? 'Envoyer' : language === 'de' ? 'Senden' : language === 'zh' ? '发送' : language === 'ar' ? 'إرسال' : 'Send'}
                </Button>
              )}
            </div>

            {step < steps.length - 1 && (
              <Button
                onClick={() => setStep(step + 1)}
                disabled={!canProceed()}
                className="bg-violet-600 hover:bg-violet-700 gap-2"
              >
                {step === steps.length - 2 ? getTranslation(language, "quizGetOffer") : getTranslation(language, "quizNext")}
                <ArrowRight className="w-4 h-4" />
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
