Deno.serve(async (req) => {
  try {
    const baseUrl = "https://verspeak.io";
    
    // Main pages with priority and change frequency
    const pages = [
      { path: "/", priority: "1.0", changefreq: "weekly" },
      { path: "/about", priority: "0.9", changefreq: "monthly" },
      { path: "/blog", priority: "0.9", changefreq: "weekly" },
      { path: "/case-studies", priority: "0.8", changefreq: "monthly" },
      { path: "/pricing", priority: "0.85", changefreq: "monthly" },
      { path: "/faq", priority: "0.8", changefreq: "monthly" },
      { path: "/online-events", priority: "0.85", changefreq: "monthly" },
      { path: "/offline-events", priority: "0.85", changefreq: "monthly" },
      { path: "/hybrid-events", priority: "0.85", changefreq: "monthly" },
      { path: "/privacy-policy", priority: "0.5", changefreq: "yearly" },
      { path: "/terms-and-conditions", priority: "0.5", changefreq: "yearly" },
    ];

    // Blog articles slugs for multiple languages
    const articleSlugs = {
      en: [
        "how-to-choose-simultaneous-interpretation-platform",
        "benefits-of-remote-simultaneous-interpretation",
        "simultaneous-interpretation-at-hybrid-events",
        "10-tips-for-international-conference-organizers",
        "live-interpretation-vs-ai-translation-pros-and-cons",
        "simultaneous-vs-consecutive-interpretation-key-differences",
        "expo-2020-dubai-verspeak-platform-case-study"
      ],
      ru: [
        "kak-vybrat-platformu-dlya-sinchronnogo-perevoda",
        "preimushchestva-udalennogo-sinchronnogo-perevoda",
        "sinkhronnyy-perevod-na-gibridnykh-meropriyatiyakh",
        "10-sovetov-dlya-organizatorov-mezhdunarodnykh-konferenciy",
        "zhivoy-perevod-vs-ii-perevod-plyusy-i-minusy",
        "sinkhronnyy-vs-posledovatelnyy-perevod-klyuchevyye-otlichiya",
        "kejs-expo-2020-dubai-i-platforma-verspeak"
      ],
      es: [
        "como-elegir-plataforma-interpretacion-simultanea",
        "beneficios-interpretacion-simultanea-remota",
        "interpretacion-simultanea-eventos-hibridos",
        "10-consejos-organizadores-conferencias-internacionales",
        "interpretacion-en-vivo-vs-traduccion-ia-pros-contras",
        "interpretacion-simultanea-vs-consecutiva-diferencias-clave",
        "caso-estudio-expo-2020-dubai-plataforma-verspeak"
      ],
      fr: [
        "comment-choisir-plateforme-interpretation-simultanee",
        "avantages-interpretation-simultanea-distante",
        "interpretation-simultanee-evenements-hybrides",
        "10-conseils-organisateurs-conferences-internationales",
        "interpretation-en-direct-vs-traduction-ia-avantages-inconvenients",
        "interpretation-simultanee-vs-consecutive-differences-cles",
        "etude-cas-expo-2020-dubai-plateforme-verspeak"
      ],
      de: [
        "simultandolmetschplattform-auswaehlen",
        "vorteile-remote-simultandolmetschung",
        "simultandolmetschung-hybrid-veranstaltungen",
        "10-tipps-organisatoren-internationaler-konferenzen",
        "live-dolmetschen-vs-ki-ubersetzung-vor-und-nachteile",
        "simultandolmetschen-vs-konsekutivdolmetschen-hauptunterschiede",
        "fallstudie-expo-2020-dubai-verspeak-plattform"
      ],
      zh: [
        "ruhe-xuanze-tongsheng-chuanyi-pingtai",
        "yuancheng-tongsheng-chuanyi-youshi",
        "hunhe-huodong-tongsheng-chuanyi",
        "guoji-huiyi-zuzuzhe-10-jianyi",
        "xianch ang-kouyi-vs-ai-fanyi-youquedian",
        "tongsheng-chuanyi-vs-jiaoti-chuanyi-guanjian-qubie",
        "anli-expo-2020-dubai-verspeak-pingtai"
      ],
      ar: [
        "kayfa-takhtar-mansat-tarjama-furiya",
        "fawaed-tarjama-furiya-baida",
        "tarjama-furiya-ahdath-hybrid",
        "10-nasiha-munazzimi-mutamarat-duwaliya",
        "tarjama-mubashira-vs-tarjama-ai-ijabiyat-salbiyat",
        "tarjama-furiya-vs-tarjama-tatabi-iya-furuqat-raisiya",
        "dirasah-halah-expo-2020-dubai-verspeak"
      ]
    };

    let xmlContent = '<?xml version="1.0" encoding="UTF-8"?>\n';
    xmlContent += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n';

    // Add main pages
    pages.forEach(({ path, priority, changefreq }) => {
      xmlContent += '  <url>\n';
      xmlContent += `    <loc>${baseUrl}${path}</loc>\n`;
      xmlContent += `    <changefreq>${changefreq}</changefreq>\n`;
      xmlContent += `    <priority>${priority}</priority>\n`;
      xmlContent += '  </url>\n';
    });

    // Add blog articles for all languages
    Object.entries(articleSlugs).forEach(([lang, slugs]) => {
      slugs.forEach(slug => {
        xmlContent += '  <url>\n';
        xmlContent += `    <loc>${baseUrl}/blog?slug=${slug}</loc>\n`;
        xmlContent += '    <changefreq>monthly</changefreq>\n';
        xmlContent += '    <priority>0.7</priority>\n';
        xmlContent += '  </url>\n';
      });
    });

    xmlContent += '</urlset>';

    return new Response(xmlContent, {
      status: 200,
      headers: {
        'Content-Type': 'application/xml; charset=utf-8',
        'Cache-Control': 'public, max-age=86400',
      },
    });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});