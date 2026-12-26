import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Menu, X, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import AIAssistantButton from "@/components/AIAssistantButton";
import { getTranslation } from "@/components/localization";
import FooterSection from "@/components/home/FooterSection";
import YandexMetrika from "@/components/YandexMetrika";
import { playClickSound } from "@/components/utils/soundClick";

export default function Layout({ children }) {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [language, setLanguage] = useState("en");
    const [isLanguageOpen, setIsLanguageOpen] = useState(false);
    const [isSolutionsOpen, setIsSolutionsOpen] = useState(false);
    const location = useLocation();

    const languages = [
        { code: "en", name: "English" },
        { code: "ru", name: "Русский" },
        { code: "es", name: "Español" },
        { code: "fr", name: "Français" },
        { code: "de", name: "Deutsch" },
        { code: "zh", name: "中文" },
        { code: "ar", name: "العربية" }
      ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
    }, []);

  useEffect(() => {
    const handleClick = (e) => {
      if (e.target.tagName === 'BUTTON' || e.target.tagName === 'A' || e.target.closest('button') || e.target.closest('a')) {
        playClickSound();
      }
    };
    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, []);

    useEffect(() => {
      // Track page views in Yandex.Metrika
      if (window.ym) {
        window.ym(56854513, 'hit', window.location.href);
      }
    }, [location]);

    useEffect(() => {
        localStorage.setItem('selectedLanguage', language);
        window.dispatchEvent(new CustomEvent('languageChange', { detail: language }));
        }, [language]);

    useEffect(() => {
      const hash = location.hash;
      if (hash) {
        setTimeout(() => {
          const element = document.querySelector(hash);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
          }
        }, 100);
      }
    }, [location]);

  const navLinks = [
    { key: "solutions", href: createPageUrl("Home") + "#solutions" },
    { key: "pricing", href: createPageUrl("Home") + "#quiz" },
    { key: "blog", href: createPageUrl("Home") + "#blog" },
    { key: "faq", href: createPageUrl("Home") + "#faq" },
  ];

  const solutionsDropdown = [
    { label: "Offline Events", href: createPageUrl("OfflineEvents") },
    { label: "Online Events", href: createPageUrl("OnlineEvents") },
    { label: "Hybrid Events", href: createPageUrl("HybridEvents") }
  ];

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? "bg-white/95 backdrop-blur-md shadow-lg" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to={createPageUrl("Home")} className="flex items-center gap-2">
              <img 
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6968be971d65409963f20edb/f7cde22f1_image.png"
                alt="VERSPEAK"
                className="h-48 w-auto"
              />
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-4">
              {navLinks.map((link) => {
                const displayName = getTranslation(language, link.key);

                return link.href.startsWith("#") ? (
                  <a
                    key={link.key}
                    href={link.href}
                    className={`px-4 py-2 rounded-full border-2 transition-all font-medium text-sm ${
                      isScrolled
                        ? "border-purple-600 text-purple-600 hover:bg-purple-600 hover:text-white"
                        : "border-white text-white hover:bg-white/20"
                    }`}
                  >
                    {displayName}
                  </a>
                ) : (
                  <Link
                    key={link.key}
                    to={link.href}
                    className={`px-4 py-2 rounded-full border-2 transition-all font-medium text-sm ${
                      isScrolled
                        ? "border-purple-600 text-purple-600 hover:bg-purple-600 hover:text-white"
                        : "border-white text-white hover:bg-white/20"
                    }`}
                  >
                    {displayName}
                  </Link>
                );
              })}

              <div className="relative">
                <button
                  onClick={() => setIsLanguageOpen(!isLanguageOpen)}
                  className="px-4 py-2 rounded-full border-2 border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white transition-all font-medium text-sm flex items-center gap-2"
                >
                  <Globe className="w-5 h-5" />
                  <span>{language.toUpperCase()}</span>
                </button>

                {isLanguageOpen && (
                  <div className="absolute right-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => {
                          setLanguage(lang.code);
                          setIsLanguageOpen(false);
                        }}
                        className={`block w-full text-left px-4 py-2 text-sm transition-colors ${
                          language === lang.code
                            ? "bg-orange-500 text-white"
                            : "text-gray-700 hover:bg-gray-50"
                        }`}
                      >
                        {lang.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`md:hidden p-2 ${isScrolled ? "text-gray-900" : "text-white"}`}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-t"
            >
              <div className="px-4 py-6 space-y-3">
                {navLinks.map((link) => {
                  const displayName = getTranslation(language, link.key);
                  return link.href.startsWith("#") ? (
                    <a
                      key={link.key}
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block px-4 py-2 rounded-full border-2 border-gray-700 text-gray-700 font-medium hover:bg-gray-700 hover:text-white transition-all"
                    >
                      {displayName}
                    </a>
                  ) : (
                    <Link
                      key={link.key}
                      to={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block px-4 py-2 rounded-full border-2 border-gray-700 text-gray-700 font-medium hover:bg-gray-700 hover:text-white transition-all"
                    >
                      {displayName}
                    </Link>
                  );
                })}

                <div className="relative pt-4 border-t border-gray-200">
                    <button
                      onClick={() => setIsLanguageOpen(!isLanguageOpen)}
                      className="w-full flex items-center justify-center gap-2 px-3 py-2 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
                    >
                      <Globe className="w-5 h-5" />
                      <span className="font-medium">{language.toUpperCase()}</span>
                    </button>

                  {isLanguageOpen && (
                    <div className="absolute right-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg z-50 w-full">
                      {languages.map((lang) => (
                        <button
                          key={lang.code}
                          onClick={() => {
                            setLanguage(lang.code);
                            setIsLanguageOpen(false);
                          }}
                          className={`block w-full text-left px-4 py-2 text-sm transition-colors ${
                            language === lang.code
                              ? "bg-orange-500 text-white"
                              : "text-gray-700 hover:bg-gray-50"
                          }`}
                        >
                          {lang.name}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {children}

          <FooterSection />
          <AIAssistantButton />
          <YandexMetrika />
          </div>
          );
          }