import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { getTranslation } from "@/components/localization";
import { Mail, Send, Apple, Play, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { base44 } from "@/api/base44Client";
import { submitVerspeakLead } from "@/lib/leadCenter";
import { toast } from "sonner";

export default function FooterSection() {
  const [language, setLanguage] = useState("en");
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [formData, setFormData] = useState({
    subject: "",
    message: "",
    contact: ""
  });
  const [isSending, setIsSending] = useState(false);

  useEffect(() => {
    const handleLanguageChange = (e) => {
      setLanguage(e.detail);
    };
    window.addEventListener("languageChange", handleLanguageChange);
    return () => window.removeEventListener("languageChange", handleLanguageChange);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSending(true);
    try {
      await submitVerspeakLead({
        contact: formData.contact,
        message: `Тема: ${formData.subject}\n\n${formData.message}`,
        source: 'Форма в футере',
      });
      toast.success(language === 'ru' ? 'Сообщение отправлено!' : 'Message sent!');
      setFormData({ subject: "", message: "", contact: "" });
      setIsContactOpen(false);
    } catch (error) {
      toast.error(language === 'ru' ? 'Ошибка отправки' : 'Error sending message');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <footer className="bg-slate-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12 items-start">
          {/* Logo and Description */}
          <div className="lg:col-span-1 flex flex-col">
            <div className="mb-8 flex items-center h-7">
              <img 
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6968be971d65409963f20edb/8f3e50d34_verspeakgorizont.png"
                alt="VERSPEAK"
                className="h-24 w-auto"
              />
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
             {getTranslation(language, 'footerDesc')}
            </p>
          </div>

          {/* Platform */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">
             {getTranslation(language, 'footerPlatform')}
            </h3>
            <ul className="space-y-3">
              <li>
                <Link to={createPageUrl("OfflineEvents")} className="text-slate-400 hover:text-white transition-colors text-sm">
                  {getTranslation(language, 'servicesOffline')}
                </Link>
              </li>
              <li>
                <Link to={createPageUrl("OnlineEvents")} className="text-slate-400 hover:text-white transition-colors text-sm">
                  {getTranslation(language, 'servicesOnline')}
                </Link>
              </li>
              <li>
                <Link to={createPageUrl("HybridEvents")} className="text-slate-400 hover:text-white transition-colors text-sm">
                  {getTranslation(language, 'servicesHybrid')}
                </Link>
              </li>
              <li>
                <Link to={createPageUrl("DemoVideos")} className="text-slate-400 hover:text-white transition-colors text-sm">
                  {getTranslation(language, 'demoVideos')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Apps */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">
              {getTranslation(language, 'footerApps')}
            </h3>
            <div className="flex flex-col gap-2">
              <a 
                href="https://apps.apple.com/ru/app/verspeak/id1496718637" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-slate-800 hover:bg-slate-700 text-white text-sm font-semibold py-2 px-4 rounded transition-colors flex items-center justify-center gap-2"
              >
                <Apple className="w-4 h-4" />
                APP STORE
              </a>
              <a 
                href="https://play.google.com/store/apps/details?id=com.verspeak.verspeak&hl=ru&gl=US&pli=1"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-slate-800 hover:bg-slate-700 text-white text-sm font-semibold py-2 px-4 rounded transition-colors flex items-center justify-center gap-2"
              >
                <Play className="w-4 h-4 fill-current" />
                GOOGLE PLAY
              </a>
              <button
                onClick={async () => {
                  try {
                    const response = await base44.functions.invoke('downloadApk');
                    const blob = new Blob([response.data], { type: 'application/vnd.android.package-archive' });
                    const url = window.URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = 'verspeak.apk';
                    document.body.appendChild(a);
                    a.click();
                    window.URL.revokeObjectURL(url);
                    a.remove();
                  } catch (error) {
                    toast.error(language === 'ru' ? 'Ошибка скачивания' : 'Download error');
                  }
                }}
                className="bg-slate-800 hover:bg-slate-700 text-white text-sm font-semibold py-2 px-4 rounded transition-colors flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                APK
              </button>
            </div>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">
             {getTranslation(language, 'footerCompany')}
            </h3>
            <ul className="space-y-3">
              <li>
                <Link to={createPageUrl("About")} className="text-slate-400 hover:text-white transition-colors text-sm">
                  {getTranslation(language, 'footerAboutUs')}
                </Link>
              </li>
              <li>
                <Link to={createPageUrl("Blog")} className="text-slate-400 hover:text-white transition-colors text-sm">
                  {getTranslation(language, 'blog')}
                </Link>
              </li>
              <li>
                <Link to={createPageUrl("FAQ")} className="text-slate-400 hover:text-white transition-colors text-sm">
                  {getTranslation(language, 'faq')}
                </Link>
              </li>
              <li>
                <a href="https://bkconf.verspeak.com/en/site/index" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors text-sm">
                 {getTranslation(language, 'admin') || (language === 'ru' ? 'Админ' : 'Admin')}
                </a>
              </li>
              </ul>
              </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">
             {getTranslation(language, 'footerContact')}
            </h3>
            <ul className="space-y-3">
              <li>
                <a href="mailto:sale@verspeak.com" className="text-slate-400 hover:text-white transition-colors text-sm flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  sale@verspeak.com
                </a>
              </li>
              <li>
                <Button 
                  onClick={() => setIsContactOpen(true)}
                  className="bg-violet-600 hover:bg-violet-700 text-white text-sm px-4 py-2 h-auto gap-2"
                >
                  <Send className="w-4 h-4" />
                  {getTranslation(language, 'footerContactUs')}
                </Button>
              </li>
              <li>
                <div className="flex gap-3 pt-2">
                  <a href="https://www.linkedin.com/company/verspeak" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                  </a>
                  <a href="https://www.instagram.com/verspeak/" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.266.069 1.646.069 4.85 0 3.204-.012 3.584-.07 4.85-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM5.838 12a6.162 6.162 0 1 1 12.324 0 6.162 6.162 0 0 1-12.324 0zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm4.965-10.322a1.44 1.44 0 1 1 2.881.001 1.44 1.44 0 0 1-2.881-.001z"/></svg>
                  </a>
                  <a href="https://www.facebook.com/verspeakapp" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                  </a>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-400 text-sm">
            © {new Date().getFullYear()} VERSPEAK. {getTranslation(language, 'footerAllRights')}
          </p>
          <div className="flex gap-6">
            <Link to={createPageUrl("PrivacyPolicy")} className="text-slate-400 hover:text-white transition-colors text-sm">
             {getTranslation(language, 'footerPrivacy')}
            </Link>
            <Link to={createPageUrl("TermsAndConditions")} className="text-slate-400 hover:text-white transition-colors text-sm">
             {getTranslation(language, 'footerTerms')}
            </Link>
          </div>
        </div>
      </div>

      <Dialog open={isContactOpen} onOpenChange={setIsContactOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle className="text-2xl">
             {getTranslation(language, 'footerContactUs')}
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4 mt-4">
            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">
               {getTranslation(language, 'footerSubject')}
              </label>
              <Input
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                placeholder={language === 'ru' ? 'Введите тему сообщения' : 'Enter subject'}
                required
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">
               {getTranslation(language, 'footerMessage')}
              </label>
              <Textarea
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder={language === 'ru' ? 'Введите текст сообщения' : 'Enter your message'}
                className="h-32"
                required
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">
               {getTranslation(language, 'footerContactInfo')}
              </label>
              <Input
                value={formData.contact}
                onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                placeholder={language === 'ru' ? 'Email или телефон' : 'Email or phone'}
                required
              />
            </div>
            <Button
              type="submit"
              disabled={isSending}
              className="w-full bg-violet-600 hover:bg-violet-700"
            >
              {isSending 
               ? getTranslation(language, 'footerSending') 
               : getTranslation(language, 'footerSend')}
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </footer>
  );
}
