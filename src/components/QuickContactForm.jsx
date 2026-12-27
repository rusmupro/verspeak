import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, MessageCircle, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { base44 } from "@/api/base44Client";
import { submitVerspeakLead } from "@/lib/leadCenter";
import { getTranslation } from "@/components/localization";
import { toast } from "sonner";

export default function QuickContactForm({ isOpen, onClose }) {
  const [language, setLanguage] = useState("en");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    const savedLanguage = localStorage.getItem('selectedLanguage') || 'en';
    setLanguage(savedLanguage);
    
    const handleLanguageChange = (e) => {
      setLanguage(e.detail);
    };
    window.addEventListener("languageChange", handleLanguageChange);
    return () => window.removeEventListener("languageChange", handleLanguageChange);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await submitVerspeakLead({
        name: formData.name,
        contact: formData.email,
        message: formData.message,
        source: 'Быстрая связь с главной',
      });

      // Keep the familiar e-mail copy as a backup; the lead is already saved.
      base44.integrations.Core.SendEmail({
          to: "sale@verspeak.com",
          subject: `Быстрое обращение от ${formData.name}`,
          body: `
            Имя: ${formData.name}
            Email: ${formData.email}
            
            Сообщение:
            ${formData.message}
          `
        }).catch((error) => console.error("Error sending e-mail copy:", error));

      setIsSubmitted(true);
      setTimeout(() => {
        onClose();
        setIsSubmitted(false);
        setFormData({ name: "", email: "", message: "" });
      }, 2000);
    } catch (error) {
      console.error("Error sending message:", error);
      toast.error(language === 'ru' ? 'Ошибка отправки. Попробуйте ещё раз.' : 'Could not send the message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-40"
              onClick={onClose}
            />
            
            <motion.div
              initial={{ opacity: 0, y: 100, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 100, scale: 0.9 }}
              className="fixed bottom-6 right-6 w-96 max-w-[calc(100vw-3rem)] bg-white rounded-2xl shadow-2xl z-50 overflow-hidden"
            >
              <div className="bg-gradient-to-r from-violet-600 to-purple-600 p-6 text-white">
                <div className="flex justify-between items-center">
                  <h3 className="text-xl font-bold">{getTranslation(language, 'quickContactTitle')}</h3>
                  <button
                    onClick={onClose}
                    className="hover:bg-white/20 p-1 rounded-lg transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <p className="text-sm mt-2 text-white/90">
                  {getTranslation(language, 'quickContactSubtitle')}
                </p>
              </div>

              <div className="p-6">
                {isSubmitted ? (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="text-center py-8"
                  >
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Send className="w-8 h-8 text-green-600" />
                    </div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">
                      {getTranslation(language, 'messageSent')}
                    </h4>
                    <p className="text-gray-600">
                      {getTranslation(language, 'weWillContact')}
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                       <Input
                         placeholder={getTranslation(language, 'yourName')}
                         value={formData.name}
                         onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                         className="text-gray-900"
                         required
                       />
                     </div>
                     <div>
                       <Input
                         type="email"
                         placeholder={getTranslation(language, 'quizEmail')}
                         value={formData.email}
                         onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                         className="text-gray-900"
                         required
                       />
                     </div>
                     <div>
                       <Textarea
                         placeholder={getTranslation(language, 'yourMessage')}
                         value={formData.message}
                         onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                         className="h-32 text-gray-900"
                         required
                       />
                     </div>
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-violet-600 hover:bg-violet-700"
                    >
                      {isSubmitting ? getTranslation(language, 'sending') : getTranslation(language, 'sendMessage')}
                    </Button>
                  </form>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
  );
}
