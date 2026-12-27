import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Apple, Play, Download, Send, Smartphone, Volume2, Lock, Building2, Headphones, Globe, QrCode } from "lucide-react";
import { toast } from "sonner";
import { submitVerspeakLead } from "@/lib/leadCenter";

export default function DemoVideos() {
  const [language, setLanguage] = useState("en");
  const [formData, setFormData] = useState({ name: "", email: "", phone: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const handleLanguageChange = (e) => {
      setLanguage(e.detail);
    };
    window.addEventListener('languageChange', handleLanguageChange);
    return () => window.removeEventListener('languageChange', handleLanguageChange);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await submitVerspeakLead({
        name: formData.name,
        contact: [formData.email, formData.phone].filter(Boolean).join(' · '),
        message: formData.phone ? `Заявка на демонстрацию VERSPEAK\nТелефон: ${formData.phone}` : 'Заявка на демонстрацию VERSPEAK',
        source: 'Запрос демо на странице видео',
      });
      toast.success(language === 'ru' ? 'Заявка отправлена!' : 'Demo request sent!');
      setFormData({ name: "", email: "", phone: "" });
    } catch (error) {
      toast.error(language === 'ru' ? 'Ошибка отправки' : 'Error sending request');
    } finally {
      setIsSubmitting(false);
    }
  };



  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Video Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">{language === "ru" ? "ВИДЕО ДЕМОНСТРАЦИЯ КАК РАБОТАЕТ VERSPEAK" : "DEMO VIDEOS HOW VERSPEAK WORKS"}</h2>
          
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-24">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-4">
                <div className="space-y-4 text-gray-600 leading-relaxed">
                  <div className="flex gap-4 items-start">
                    <Smartphone className="w-5 h-5 text-gray-700 flex-shrink-0 mt-1" />
                    <p>{language === "ru" ? "Мобильное приложение VERSPEAK может использоваться слушателями как альтернатива приёмникам." : "Our listener's app can be used as an alternative to receivers."}</p>
                  </div>
                  <div className="flex gap-4 items-start">
                    <Volume2 className="w-5 h-5 text-gray-700 flex-shrink-0 mt-1" />
                    <p>{language === "ru" ? "Весь звук перевода поступает из виртуальной кабины переводчика и передается в наше приложение." : "All interpretation audio comes out of the interpreter's virtual booth and is transferred to our app."}</p>
                  </div>
                  <div className="flex gap-4 items-start">
                    <Lock className="w-5 h-5 text-gray-700 flex-shrink-0 mt-1" />
                    <p>{language === "ru" ? "Слушатель входит со специально сгенерированным кодом конференции и слушает перевод на выбранном языке, даже в фоновом режиме." : "The listener logs in with a specially generated conference code and listens to the interpretation in the selected language, even in the background mode."}</p>
                  </div>
                  <div className="flex gap-4 items-start">
                    <Building2 className="w-5 h-5 text-gray-700 flex-shrink-0 mt-1" />
                    <p>{language === "ru" ? "Наше приложение удобно, если ваше мероприятие имеет несколько залов одновременно." : "Our application is also convenient if your event has several halls at the same time."}</p>
                  </div>
                  <div className="flex gap-4 items-start">
                    <Headphones className="w-5 h-5 text-gray-700 flex-shrink-0 mt-1" />
                    <p>{language === "ru" ? "С нашим приложением не нужно распределять многоразовые наушники — слушатели могут легко переключаться между залами прямо в приложении на своих смартфонах." : "With our application, there is no need to distribute and then return reusable headphones, listeners of your event can easily switch between halls right in the application on their smartphones."}</p>
                  </div>
                </div>
              </div>
              <div>
                <h4 className="text-lg font-bold text-gray-900 mb-4">{language === "ru" ? "ПЕРЕВОД ЧЕРЕЗ ПРИЛОЖЕНИЕ" : "TRANSLATION THROUGH THE APP"}</h4>
                <div className="aspect-video rounded-lg overflow-hidden shadow-lg">
                  <iframe width="100%" height="100%" src="https://www.youtube.com/embed/JPqcQPAFOyw" title="VERSPEAK Demo 1" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen className="w-full h-full"></iframe>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-4">
                <div className="space-y-4 text-gray-600 leading-relaxed">
                  <div className="flex gap-4 items-start">
                    <Globe className="w-5 h-5 text-gray-700 flex-shrink-0 mt-1" />
                    <p>{language === "ru" ? "Помимо мобильного приложения VERSPEAK можно слушать перевод просто в браузере смартфона или компьютера." : "In addition to the VERSPEAK mobile app, you can listen to the interpretation in a browser on your smartphone or computer."}</p>
                  </div>
                  <div className="flex gap-4 items-start">
                    <QrCode className="w-5 h-5 text-gray-700 flex-shrink-0 mt-1" />
                    <p>{language === "ru" ? "Слушатель переходит на страницу перевода по ссылке или отсканировав QR, где выбирает и слушает перевод на выбранном языке." : "The listener goes to the interpretation page via a link or by scanning a QR code, where they select and listen to the interpretation in the selected language."}</p>
                  </div>
                </div>
              </div>
              <div>
                <h4 className="text-lg font-bold text-gray-900 mb-4">{language === "ru" ? "ПЕРЕВОД ЧЕРЕЗ БРАУЗЕР" : "TRANSLATION THROUGH BROWSER"}</h4>
                <div className="aspect-video rounded-lg overflow-hidden shadow-lg">
                  <iframe width="100%" height="100%" src="https://www.youtube.com/embed/wXwgX43iViU" title="VERSPEAK Demo 2" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen className="w-full h-full"></iframe>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>





    </div>
  );
}
