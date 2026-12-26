import React, { useEffect, useState, useRef } from "react";

export default function ScrambleText({ text, className = "", speed = 15, triggerOnScroll = true }) {
  const [displayText, setDisplayText] = useState(text);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef(null);
  const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyzАБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯабвгдеёжзийклмнопрстуфхцчшщъыьэюя0123456789ÁáÉéÍíÓóÚúàèìòùâêîôûäëïöüçñÀÈÌÒÙÂÊÎÔÛÄËÏÖÜÇÑ中文アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン日本語한글ㄱㄴㄷㄹㅁㅂㅃㅄㅅअआइईउऊएऐओऔکگی0123456789ابجدهوزحطيكلمنسعفصقرشتثخذضظغ";

  useEffect(() => {
    setDisplayText(text);
    setHasAnimated(false);
    animateText();
  }, [text]);

  useEffect(() => {
    if (!triggerOnScroll || hasAnimated) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true);
            animateText();
          }
        });
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [hasAnimated, triggerOnScroll]);

  const animateText = () => {
    let iteration = 0;
    const interval = setInterval(() => {
      setDisplayText(
        text
          .split("")
          .map((letter, index) => {
            if (index < iteration) {
              return text[index];
            }
            return letter === " " ? " " : characters[Math.floor(Math.random() * characters.length)];
          })
          .join("")
      );

      if (iteration >= text.length) {
        clearInterval(interval);
      }

      iteration += 1 / 2;
    }, speed);
  };

  return <span ref={ref} className={className}>{displayText}</span>;
}