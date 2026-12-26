import { useEffect } from "react";

export default function YandexMetrika() {
  useEffect(() => {
    // Initialize Yandex.Metrika
    window.ym = window.ym || function() {
      (window.ym.a = window.ym.a || []).push(arguments);
    };
    window.ym.l = 1 * new Date();

    // Check if script already exists
    const existingScript = document.querySelector('script[src="https://mc.yandex.ru/metrika/tag.js"]');
    if (!existingScript) {
      const script = document.createElement("script");
      script.type = "text/javascript";
      script.async = true;
      script.src = "https://mc.yandex.ru/metrika/tag.js";
      document.head.appendChild(script);
      
      script.onload = () => {
        window.ym(56854513, 'init', {
          webvisor: true,
          clickmap: true,
          accurateTrackBounce: true,
          trackLinks: true
        });
      };
    } else {
      window.ym(56854513, 'init', {
        webvisor: true,
        clickmap: true,
        accurateTrackBounce: true,
        trackLinks: true
      });
    }
  }, []);

  return (
    <noscript>
      <div>
        <img 
          src="https://mc.yandex.ru/watch/56854513" 
          style={{ position: 'absolute', left: '-9999px' }} 
          alt="Yandex.Metrika" 
        />
      </div>
    </noscript>
  );
}