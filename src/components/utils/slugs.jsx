export const articleSlugs = {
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

export const getArticleSlug = (language, index) => {
  return (articleSlugs[language] || articleSlugs.en)[index];
};

export const getArticleIndexBySlug = (language, slug) => {
  const slugs = articleSlugs[language] || articleSlugs.en;
  return slugs.indexOf(slug);
};