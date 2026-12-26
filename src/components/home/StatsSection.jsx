import React, { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import ScrambleText from "@/components/ScrambleText";
import { getTranslation } from "@/components/localization";

const stats = [
  { number: 600, labelKey: "statsClients", suffix: "" },
  { number: 4500, labelKey: "statsInterpreters", suffix: "+" },
  { number: 15600, labelKey: "statsEvents", suffix: "" },
];

function AnimatedCounter({ value, suffix }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  
  useEffect(() => {
    if (!isInView) return;
    
    const duration = 2000;
    const steps = 60;
    const increment = value / steps;
    let current = 0;
    
    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    
    return () => clearInterval(timer);
  }, [value, isInView]);
  
  return (
    <span ref={ref}>
      {count.toLocaleString()}{suffix}
    </span>
  );
}

export default function StatsSection() {
  const [language, setLanguage] = React.useState("en");

  React.useEffect(() => {
    const handleLanguageChange = (e) => {
      setLanguage(e.detail);
    };
    window.addEventListener("languageChange", handleLanguageChange);
    return () => window.removeEventListener("languageChange", handleLanguageChange);
  }, []);

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
             <ScrambleText text={getTranslation(language, 'statsNumbersTitle')} speed={25} />
           </h2>
           <p className="text-gray-600">
             <ScrambleText text={getTranslation(language, 'statsNumbersSubtitle')} speed={25} />
           </p>
        </motion.div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.labelKey}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: index * 0.2, ease: "easeOut" }}
              className="text-center"
            >
              <div className="relative inline-block">
                <div className="absolute -inset-4 bg-gradient-to-r from-violet-100 to-purple-100 rounded-full blur-xl opacity-60" />
                <p className="relative text-5xl sm:text-6xl lg:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-purple-600">
                  <AnimatedCounter value={stat.number} suffix={stat.suffix} />
                </p>
              </div>
              <p className="mt-4 text-gray-600 font-medium tracking-wider">
                {getTranslation(language, stat.labelKey)}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}