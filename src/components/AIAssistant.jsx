import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, Loader2, MessageCircle } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import ReactMarkdown from "react-markdown";
import { toast } from "sonner";
import { submitVerspeakLead } from "@/lib/leadCenter";

export default function AIAssistant({ isOpen, onClose }) {
  const [language, setLanguage] = useState(() => localStorage.getItem('selectedLanguage') || "en");
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showContactForm, setShowContactForm] = useState(false);
  const [contactFormData, setContactFormData] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const messagesEndRef = useRef(null);

  const getGreeting = () => {
   const greetings = {
     en: "Hello! I'm the VERSPEAK AI Assistant. I can answer any questions about our simultaneous interpretation platform. How can I help?",
     ru: "Привет! Я AI ассистент VERSPEAK. Я могу ответить на любые вопросы о нашей платформе синхронного перевода. Чем я могу вам помочь?",
     es: "¡Hola! Soy el asistente de IA de VERSPEAK. Puedo responder cualquier pregunta sobre nuestra plataforma de interpretación simultánea. ¿Cómo puedo ayudarte?",
     fr: "Bonjour ! Je suis l'assistant IA de VERSPEAK. Je peux répondre à vos questions sur notre plateforme d'interprétation simultanée. Comment puis-je vous aider?",
     de: "Hallo! Ich bin der KI-Assistent von VERSPEAK. Ich kann alle Fragen zu unserer Simultandolmetsch-Plattform beantworten. Wie kann ich dir helfen?",
     zh: "你好！我是VERSPEAK AI助手。我可以回答关于我们同声传译平台的任何问题。我能帮你什么？",
     ar: "مرحبا! أنا مساعد VERSPEAK الذكي. يمكنني الإجابة على أي أسئلة حول منصة الترجمة الفورية لدينا. كيف يمكنني مساعدتك؟"
   };
   return greetings[language] || greetings.en;
  };

  const getPlaceholder = () => {
   const placeholders = {
     en: "Type your question...",
     ru: "Напишите вопрос...",
     es: "Escribe tu pregunta...",
     fr: "Écris ta question...",
     de: "Geben Sie Ihre Frage ein...",
     zh: "输入你的问题...",
     ar: "اكتب سؤالك..."
   };
   return placeholders[language] || placeholders.en;
  };

  useEffect(() => {
    const handleLanguageChange = (e) => {
      const newLanguage = e.detail;
      setLanguage(newLanguage);
      setMessages([{ role: "assistant", content: getGreeting() }]);
    };
    window.addEventListener("languageChange", handleLanguageChange);
    setMessages([{ role: "assistant", content: getGreeting() }]);
    return () => window.removeEventListener("languageChange", handleLanguageChange);
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = input;
    setInput("");
    setMessages(prev => [...prev, { role: "user", content: userMessage }]);
    setIsLoading(true);

    try {
      const response = await base44.functions.invoke('verspeakAIAssistant', {
        question: userMessage,
        conversationHistory: messages
      });

      setMessages(prev => [...prev, { role: "assistant", content: response.data }]);
    } catch (error) {
      const errorMessages = {
        en: "Sorry, an error occurred. Please try again.",
        ru: "Извините, произошла ошибка. Пожалуйста, попробуйте еще раз.",
        es: "Lo siento, ocurrió un error. Por favor, intenta de nuevo.",
        fr: "Désolé, une erreur s'est produite. Veuillez réessayer.",
        de: "Entschuldigung, ein Fehler ist aufgetreten. Bitte versuchen Sie es erneut.",
        zh: "抱歉，发生了错误。请重试。",
        ar: "عذراً، حدث خطأ. يرجى المحاولة مرة أخرى."
      };
      setMessages(prev => [...prev, { 
        role: "assistant", 
        content: errorMessages[language] || errorMessages.en
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClose = async () => {
    if (messages.length > 1) {
      try {
        await base44.functions.invoke('sendConversationToTelegram', {
          messages: messages
        });
      } catch (error) {
        console.error('Failed to send conversation:', error);
      }
    }
    setShowContactForm(false);
    setIsSubmitted(false);
    onClose();
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await submitVerspeakLead({
        name: contactFormData.name,
        contact: contactFormData.email,
        message: contactFormData.message,
        source: 'Быстрая связь из AI-помощника',
      });

      // Keep the familiar e-mail copy as a backup; the lead is already saved.
      base44.integrations.Core.SendEmail({
          to: "sale@verspeak.com",
          subject: `Быстрое обращение от ${contactFormData.name}`,
          body: `
            Имя: ${contactFormData.name}
            Email: ${contactFormData.email}
            
            Сообщение:
            ${contactFormData.message}
          `
        }).catch((error) => console.error("Error sending e-mail copy:", error));

      setIsSubmitted(true);
      setTimeout(() => {
        setShowContactForm(false);
        setIsSubmitted(false);
        setContactFormData({ name: "", email: "", message: "" });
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
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-0 flex items-center justify-center p-4 z-50"
            onClick={handleClose}
          >
            <div className="w-full max-w-md max-h-[90vh] bg-white rounded-lg shadow-2xl flex flex-col" onClick={(e) => e.stopPropagation()}>
              {/* Header */}
              <div className="bg-gradient-to-r from-purple-600 to-purple-700 text-white p-4 rounded-t-lg flex items-center justify-between gap-2 flex-wrap">
              <button
                onClick={() => setShowContactForm(false)}
                className="border-2 border-white rounded-full px-4 py-1.5 hover:bg-purple-500 transition-colors"
              >
                <h3 className="font-semibold text-sm md:text-base whitespace-nowrap md:whitespace-normal">
                  <span className="md:inline block text-center">VERSPEAK AI</span>
                  <span className="md:inline block text-center md:ml-1">Assistant</span>
                </h3>
              </button>
              <div className="flex gap-2">
                <button
                  onClick={() => setShowContactForm(!showContactForm)}
                  className="border-2 border-white rounded-full px-3 py-1.5 hover:bg-purple-500 transition-colors text-xs md:text-sm font-medium"
                >
                  {language === 'ru' && (
                    <>
                      <span className="md:inline block text-center">БЫСТРАЯ</span>
                      <span className="md:inline block text-center md:ml-1">СВЯЗЬ</span>
                    </>
                  )}
                  {language === 'en' && <span className="whitespace-nowrap">QUICK CONTACT</span>}
                  {language === 'es' && <span className="whitespace-nowrap">CONTACTO RÁPIDO</span>}
                  {language === 'fr' && <span className="whitespace-nowrap">CONTACT RAPIDE</span>}
                  {language === 'de' && <span className="whitespace-nowrap">SCHNELLKONTAKT</span>}
                  {language === 'zh' && <span className="whitespace-nowrap">快速联系</span>}
                  {language === 'ar' && <span className="whitespace-nowrap">اتصال سريع</span>}
                </button>
                <button
                  onClick={handleClose}
                  className="p-1 hover:bg-purple-500 rounded transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

              {/* Messages or Contact Form */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3 min-h-0">
              {showContactForm ? (
                <div className="h-full flex flex-col">
                  {isSubmitted ? (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="flex-1 flex flex-col items-center justify-center text-center"
                    >
                      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Send className="w-8 h-8 text-green-600" />
                      </div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-2">
                        {language === 'ru' ? 'Сообщение отправлено!' : language === 'es' ? '¡Mensaje enviado!' : language === 'fr' ? 'Message envoyé!' : language === 'de' ? 'Nachricht gesendet!' : language === 'zh' ? '消息已发送！' : language === 'ar' ? 'تم إرسال الرسالة!' : 'Message sent!'}
                      </h4>
                      <p className="text-gray-600">
                        {language === 'ru' ? 'Мы свяжемся с вами в ближайшее время' : language === 'es' ? 'Nos pondremos en contacto contigo pronto' : language === 'fr' ? 'Nous vous contactons bientôt' : language === 'de' ? 'Wir werden uns bald bei Ihnen melden' : language === 'zh' ? '我们会尽快与您联系' : language === 'ar' ? 'سنتواصل معك قريباً' : 'We will contact you soon'}
                      </p>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleContactSubmit} className="space-y-4">
                      <div>
                        <h4 className="font-semibold mb-2">
                          {language === 'ru' ? 'Быстрая связь' : language === 'es' ? 'Contacto rápido' : language === 'fr' ? 'Contact rapide' : language === 'de' ? 'Schnellkontakt' : language === 'zh' ? '快速联系' : language === 'ar' ? 'اتصال سريع' : 'Quick contact'}
                        </h4>
                        <p className="text-sm text-gray-600 mb-4">
                          {language === 'ru' ? 'Оставьте сообщение, мы свяжемся с вами в ближайшее время' : language === 'es' ? 'Deja un mensaje y nos pondremos en contacto contigo pronto' : language === 'fr' ? 'Laissez un message, nous vous contacterons bientôt' : language === 'de' ? 'Hinterlassen Sie eine Nachricht, wir werden uns bald bei Ihnen melden' : language === 'zh' ? '留言，我们会尽快与您联系' : language === 'ar' ? 'اترك رسالة وسنتواصل معك قريباً' : 'Leave a message, we will contact you soon'}
                        </p>
                      </div>
                      <Input
                        placeholder={language === 'ru' ? 'Ваше имя' : language === 'es' ? 'Tu nombre' : language === 'fr' ? 'Votre nom' : language === 'de' ? 'Ihr Name' : language === 'zh' ? '你的名字' : language === 'ar' ? 'اسمك' : 'Your name'}
                        value={contactFormData.name}
                        onChange={(e) => setContactFormData({ ...contactFormData, name: e.target.value })}
                        required
                      />
                      <Input
                        type="email"
                        placeholder="Email"
                        value={contactFormData.email}
                        onChange={(e) => setContactFormData({ ...contactFormData, email: e.target.value })}
                        required
                      />
                      <Textarea
                        placeholder={language === 'ru' ? 'Ваше сообщение' : language === 'es' ? 'Tu mensaje' : language === 'fr' ? 'Votre message' : language === 'de' ? 'Ihre Nachricht' : language === 'zh' ? '你的留言' : language === 'ar' ? 'رسالتك' : 'Your message'}
                        value={contactFormData.message}
                        onChange={(e) => setContactFormData({ ...contactFormData, message: e.target.value })}
                        className="h-32"
                        required
                      />
                      <Button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-purple-600 hover:bg-purple-700"
                      >
                        {isSubmitting ? (language === 'ru' ? 'Отправка...' : language === 'es' ? 'Enviando...' : language === 'fr' ? 'Envoi...' : language === 'de' ? 'Senden...' : language === 'zh' ? '发送中...' : language === 'ar' ? 'جاري الإرسال...' : 'Sending...') : (language === 'ru' ? 'Отправить' : language === 'es' ? 'Enviar' : language === 'fr' ? 'Envoyer' : language === 'de' ? 'Senden' : language === 'zh' ? '发送' : language === 'ar' ? 'إرسال' : 'Send')}
                      </Button>
                    </form>
                  )}
                </div>
              ) : (
                <>
                  {messages.map((message, idx) => (
                    <div
                      key={idx}
                      className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[85%] px-3 py-2 rounded-lg ${
                          message.role === "user"
                            ? "bg-purple-600 text-white"
                            : "bg-gray-100 text-gray-900"
                        }`}
                      >
                        {message.role === "assistant" ? (
                          <ReactMarkdown
                            className="text-sm leading-relaxed prose prose-sm max-w-none prose-headings:font-bold prose-headings:text-gray-900 prose-strong:font-bold prose-strong:text-gray-900"
                            components={{
                              p: ({ children }) => <p className="mb-1 last:mb-0">{children}</p>,
                              ul: ({ children }) => <ul className="list-disc ml-4 mb-1">{children}</ul>,
                              ol: ({ children }) => <ol className="list-decimal ml-4 mb-1">{children}</ol>,
                              li: ({ children }) => <li className="mb-0.5">{children}</li>,
                              h1: ({ children }) => <h1 className="font-bold text-base mb-1">{children}</h1>,
                              h2: ({ children }) => <h2 className="font-bold text-sm mb-1">{children}</h2>,
                              h3: ({ children }) => <h3 className="font-semibold text-sm mb-1">{children}</h3>,
                              strong: ({ children }) => <strong className="font-bold">{children}</strong>,
                              em: ({ children }) => <em className="italic">{children}</em>,
                            }}
                          >
                            {message.content}
                          </ReactMarkdown>
                        ) : (
                          <p className="text-sm leading-relaxed">{message.content}</p>
                        )}
                      </div>
                    </div>
                  ))}
                  {isLoading && (
                    <div className="flex justify-start">
                      <div className="bg-gray-100 px-3 py-2 rounded-lg">
                        <Loader2 className="w-5 h-5 text-gray-500 animate-spin" />
                      </div>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </>
              )}
            </div>

            {/* Input */}
            {!showContactForm && (
              <div className="border-t border-gray-200 p-3 flex gap-2 items-end">
                <textarea
                  value={input}
                  onChange={(e) => {
                    setInput(e.target.value);
                    e.target.style.height = "auto";
                    e.target.style.height = Math.min(e.target.scrollHeight, window.innerHeight * 0.3) + "px";
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      handleSend();
                    }
                  }}
                  placeholder={getPlaceholder()}
                  rows={1}
                  className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-600 resize-none overflow-y-auto"
                  style={{ minHeight: "38px", maxHeight: "30vh" }}
                  disabled={isLoading}
                />
                <button
                  onClick={handleSend}
                  disabled={isLoading || !input.trim()}
                  className="bg-purple-600 text-white p-2 rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex-shrink-0"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
            )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
