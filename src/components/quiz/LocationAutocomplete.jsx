import React, { useState, useEffect } from "react";
import { Check, ChevronsUpDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { getTranslation } from "@/components/localization";

const countriesData = {
  en: ["Russia", "USA", "United Kingdom", "Germany", "France", "Spain", 
       "Italy", "Canada", "Australia", "Japan", "China", "India", "Brazil",
       "Mexico", "Argentina", "Turkey", "Poland", "Netherlands", "Switzerland",
       "Sweden", "Norway", "Denmark", "Finland", "Belgium", "Austria"],
  es: ["Rusia", "Estados Unidos", "Reino Unido", "Alemania", "Francia", "España",
       "Italia", "Canadá", "Australia", "Japón", "China", "India", "Brasil",
       "México", "Argentina", "Turquía", "Polonia", "Países Bajos", "Suiza",
       "Suecia", "Noruega", "Dinamarca", "Finlandia", "Bélgica", "Austria"],
  fr: ["Russie", "États-Unis", "Royaume-Uni", "Allemagne", "France", "Espagne",
       "Italie", "Canada", "Australie", "Japon", "Chine", "Inde", "Brésil",
       "Mexique", "Argentine", "Turquie", "Pologne", "Pays-Bas", "Suisse",
       "Suède", "Norvège", "Danemark", "Finlande", "Belgique", "Autriche"],
  de: ["Russland", "USA", "Großbritannien", "Deutschland", "Frankreich", "Spanien",
       "Italien", "Kanada", "Australien", "Japan", "China", "Indien", "Brasilien",
       "Mexiko", "Argentinien", "Türkei", "Polen", "Niederlande", "Schweiz",
       "Schweden", "Norwegen", "Dänemark", "Finnland", "Belgien", "Österreich"],
  zh: ["俄罗斯", "美国", "英国", "德国", "法国", "西班牙",
       "意大利", "加拿大", "澳大利亚", "日本", "中国", "印度", "巴西",
       "墨西哥", "阿根廷", "土耳其", "波兰", "荷兰", "瑞士",
       "瑞典", "挪威", "丹麦", "芬兰", "比利时", "奥地利"],
  ru: ["Россия", "США", "Великобритания", "Германия", "Франция", "Испания", 
       "Италия", "Канада", "Австралия", "Япония", "Китай", "Индия", "Бразилия",
       "Мексика", "Аргентина", "Турция", "Польша", "Нидерланды", "Швейцария",
       "Швеция", "Норвегия", "Дания", "Финляндия", "Бельгия", "Австрия"]
};

const citiesByCountryData = {
  en: {
    "Russia": ["Moscow", "St. Petersburg", "Novosibirsk", "Yekaterinburg", "Kazan", "Nizhny Novgorod", "Chelyabinsk", "Samara", "Omsk", "Rostov-on-Don"],
    "USA": ["New York", "Los Angeles", "Chicago", "Houston", "Phoenix", "Philadelphia", "San Antonio", "San Diego", "Dallas", "San Jose"],
    "United Kingdom": ["London", "Manchester", "Birmingham", "Leeds", "Glasgow", "Liverpool", "Edinburgh", "Bristol", "Sheffield", "Newcastle"],
    "Germany": ["Berlin", "Munich", "Hamburg", "Frankfurt", "Cologne", "Stuttgart", "Düsseldorf", "Dortmund", "Essen", "Leipzig"],
    "France": ["Paris", "Marseille", "Lyon", "Toulouse", "Nice", "Nantes", "Strasbourg", "Montpellier", "Bordeaux", "Lille"],
    "Spain": ["Madrid", "Barcelona", "Valencia", "Seville", "Zaragoza", "Málaga", "Murcia", "Palma", "Bilbao", "Alicante"],
    "Italy": ["Rome", "Milan", "Naples", "Turin", "Palermo", "Genoa", "Bologna", "Florence", "Bari", "Catania"],
    "Canada": ["Toronto", "Montreal", "Vancouver", "Calgary", "Edmonton", "Ottawa", "Winnipeg", "Quebec City", "Hamilton", "Kitchener"],
  },
  ru: {
    "Россия": ["Москва", "Санкт-Петербург", "Новосибирск", "Екатеринбург", "Казань", "Нижний Новгород", "Челябинск", "Самара", "Омск", "Ростов-на-Дону"],
    "США": ["Нью-Йорк", "Лос-Анджелес", "Чикаго", "Хьюстон", "Феникс", "Филадельфия", "Сан-Антонио", "Сан-Диего", "Даллас", "Сан-Хосе"],
    "Великобритания": ["Лондон", "Манчестер", "Бирмингем", "Лидс", "Глазго", "Ливерпуль", "Эдинбург", "Бристоль", "Шеффилд", "Ньюкасл"],
    "Германия": ["Берлин", "Мюнхен", "Гамбург", "Франкфурт", "Кёльн", "Штутгарт", "Дюссельдорф", "Дортмунд", "Эссен", "Лейпциг"],
    "Франция": ["Париж", "Марсель", "Лион", "Тулуза", "Ницца", "Нант", "Страсбург", "Монпелье", "Бордо", "Лилль"],
    "Испания": ["Мадрид", "Барселона", "Валенсия", "Севилья", "Сарагоса", "Малага", "Мурсия", "Пальма", "Бильбао", "Аликанте"],
    "Италия": ["Рим", "Милан", "Неаполь", "Турин", "Палермо", "Генуя", "Болонья", "Флоренция", "Бари", "Катания"],
    "Канада": ["Торонто", "Монреаль", "Ванкувер", "Калгари", "Эдмонтон", "Оттава", "Виннипег", "Квебек", "Гамильтон", "Китченер"],
  },
  es: {
    "Rusia": ["Moscú", "San Petersburgo", "Novosibirsk", "Ekaterimburgo", "Kazán", "Nizhni Novgorod", "Cheliábinsk", "Samara", "Omsk", "Rostov del Don"],
    "Estados Unidos": ["Nueva York", "Los Ángeles", "Chicago", "Houston", "Phoenix", "Filadelfia", "San Antonio", "San Diego", "Dallas", "San José"],
    "Reino Unido": ["Londres", "Mánchester", "Birmingham", "Leeds", "Glasgow", "Liverpool", "Edimburgo", "Bristol", "Sheffield", "Newcastle"],
    "Alemania": ["Berlín", "Múnich", "Hamburgo", "Fráncfort", "Colonia", "Stuttgart", "Düsseldorf", "Dortmund", "Essen", "Leipzig"],
    "Francia": ["París", "Marsella", "Lyon", "Toulouse", "Niza", "Nantes", "Estrasburgo", "Montpellier", "Burdeos", "Lille"],
    "España": ["Madrid", "Barcelona", "Valencia", "Sevilla", "Zaragoza", "Málaga", "Murcia", "Palma", "Bilbao", "Alicante"],
    "Italia": ["Roma", "Milán", "Nápoles", "Turín", "Palermo", "Génova", "Bolonia", "Florencia", "Bari", "Catania"],
    "Canadá": ["Toronto", "Montreal", "Vancouver", "Calgary", "Edmonton", "Ottawa", "Winnipeg", "Quebec", "Hamilton", "Kitchener"],
  },
  fr: {
    "Russie": ["Moscou", "Saint-Pétersbourg", "Novossibirsk", "Iekaterinbourg", "Kazan", "Nijni Novgorod", "Tcheliabinsk", "Samara", "Omsk", "Rostov-sur-le-Don"],
    "États-Unis": ["New York", "Los Angeles", "Chicago", "Houston", "Phoenix", "Philadelphie", "San Antonio", "San Diego", "Dallas", "San Jose"],
    "Royaume-Uni": ["Londres", "Manchester", "Birmingham", "Leeds", "Glasgow", "Liverpool", "Édimbourg", "Bristol", "Sheffield", "Newcastle"],
    "Allemagne": ["Berlin", "Munich", "Hambourg", "Francfort", "Cologne", "Stuttgart", "Düsseldorf", "Dortmund", "Essen", "Leipzig"],
    "France": ["Paris", "Marseille", "Lyon", "Toulouse", "Nice", "Nantes", "Strasbourg", "Montpellier", "Bordeaux", "Lille"],
    "Espagne": ["Madrid", "Barcelone", "Valence", "Séville", "Saragosse", "Málaga", "Murcie", "Palma", "Bilbao", "Alicante"],
    "Italie": ["Rome", "Milan", "Naples", "Turin", "Palerme", "Gênes", "Bologne", "Florence", "Bari", "Catane"],
    "Canada": ["Toronto", "Montréal", "Vancouver", "Calgary", "Edmonton", "Ottawa", "Winnipeg", "Québec", "Hamilton", "Kitchener"],
  },
  de: {
    "Russland": ["Moskau", "Sankt Petersburg", "Nowosibirsk", "Jekaterinburg", "Kasan", "Nischni Nowgorod", "Tscheljabinsk", "Samara", "Omsk", "Rostow am Don"],
    "USA": ["New York", "Los Angeles", "Chicago", "Houston", "Phoenix", "Philadelphia", "San Antonio", "San Diego", "Dallas", "San Jose"],
    "Großbritannien": ["London", "Manchester", "Birmingham", "Leeds", "Glasgow", "Liverpool", "Edinburgh", "Bristol", "Sheffield", "Newcastle"],
    "Deutschland": ["Berlin", "München", "Hamburg", "Frankfurt", "Köln", "Stuttgart", "Düsseldorf", "Dortmund", "Essen", "Leipzig"],
    "Frankreich": ["Paris", "Marseille", "Lyon", "Toulouse", "Nizza", "Nantes", "Straßburg", "Montpellier", "Bordeaux", "Lille"],
    "Spanien": ["Madrid", "Barcelona", "Valencia", "Sevilla", "Saragossa", "Málaga", "Murcia", "Palma", "Bilbao", "Alicante"],
    "Italien": ["Rom", "Mailand", "Neapel", "Turin", "Palermo", "Genua", "Bologna", "Florenz", "Bari", "Catania"],
    "Kanada": ["Toronto", "Montreal", "Vancouver", "Calgary", "Edmonton", "Ottawa", "Winnipeg", "Quebec", "Hamilton", "Kitchener"],
  },
  zh: {
    "俄罗斯": ["莫斯科", "圣彼得堡", "新西伯利亚", "叶卡捷琳堡", "喀山", "下诺夫哥罗德", "车里雅宾斯克", "萨马拉", "鄂木斯克", "顿河畔罗斯托夫"],
    "美国": ["纽约", "洛杉矶", "芝加哥", "休斯顿", "凤凰城", "费城", "圣安东尼奥", "圣地亚哥", "达拉斯", "圣何塞"],
    "英国": ["伦敦", "曼彻斯特", "伯明翰", "利兹", "格拉斯哥", "利物浦", "爱丁堡", "布里斯托尔", "谢菲尔德", "纽卡斯尔"],
    "德国": ["柏林", "慕尼黑", "汉堡", "法兰克福", "科隆", "斯图加特", "杜塞尔多夫", "多特蒙德", "埃森", "莱比锡"],
    "法国": ["巴黎", "马赛", "里昂", "图卢兹", "尼斯", "南特", "斯特拉斯堡", "蒙彼利埃", "波尔多", "里尔"],
    "西班牙": ["马德里", "巴塞罗那", "瓦伦西亚", "塞维利亚", "萨拉戈萨", "马拉加", "穆尔西亚", "帕尔马", "毕尔巴鄂", "阿利坎特"],
    "意大利": ["罗马", "米兰", "那不勒斯", "都灵", "巴勒莫", "热那亚", "博洛尼亚", "佛罗伦萨", "巴里", "卡塔尼亚"],
    "加拿大": ["多伦多", "蒙特利尔", "温哥华", "卡尔加里", "埃德蒙顿", "渥太华", "温尼伯", "魁北克市", "汉密尔顿", "基奇纳"],
  },
  ar: {
    "روسيا": ["موسكو", "سانت بطرسبرغ", "نوفوسيبيرسك", "يكاترينبورغ", "قازان", "نيجني نوفغورود", "تشيليابينسك", "سمارة", "أومسك", "روستوف على الدون"],
    "الولايات المتحدة": ["نيويورك", "لوس أنجلوس", "شيكاغو", "هيوستن", "فينيكس", "فيلادلفيا", "سان أنطونيو", "سان دييغو", "دالاس", "سان خوسيه"],
    "المملكة المتحدة": ["لندن", "مانشستر", "برمنغهام", "ليدز", "غلاسكو", "ليفربول", "إدنبرة", "بريستول", "شيفيلد", "نيوكاسل"],
    "ألمانيا": ["برلين", "ميونخ", "هامبورغ", "فرانكفورت", "كولونيا", "شتوتغارت", "دوسلدورف", "دورتموند", "إيسن", "لايبزيغ"],
    "فرنسا": ["باريس", "مرسيليا", "ليون", "تولوز", "نيس", "نانت", "ستراسبورغ", "مونبلييه", "بوردو", "ليل"],
    "إسبانيا": ["مدريد", "برشلونة", "فالنسيا", "إشبيلية", "سرقسطة", "مالقة", "مرسية", "بالما", "بلباو", "أليكانتي"],
    "إيطاليا": ["روما", "ميلانو", "نابولي", "تورينو", "باليرمو", "جنوة", "بولونيا", "فلورنسا", "باري", "كاتانيا"],
    "كندا": ["تورونتو", "مونتريال", "فانكوفر", "كالغاري", "إدمونتون", "أوتاوا", "وينيبيغ", "مدينة كيبيك", "هاميلتون", "كيتشنر"],
  }
};

export default function LocationAutocomplete({ type, value, onChange, placeholder, selectedCountry }) {
  const [open, setOpen] = useState(false);
  const [language, setLanguage] = useState("en");

  useEffect(() => {
    const handleLanguageChange = (event) => {
      setLanguage(event.detail);
    };
    window.addEventListener('languageChange', handleLanguageChange);
    return () => window.removeEventListener('languageChange', handleLanguageChange);
  }, []);

  const getCountries = () => {
    return countriesData[language] || countriesData.en;
  };

  const getCities = () => {
    const countriesMap = citiesByCountryData[language] || citiesByCountryData.en;
    return countriesMap[selectedCountry] || [];
  };

  const options = type === "country" ? getCountries() : getCities();

  const searchPlaceholder = language === "en" ? "Search..." :
                           language === "ru" ? "Поиск..." :
                           language === "es" ? "Buscar..." :
                           language === "fr" ? "Rechercher..." :
                           language === "de" ? "Suchen..." :
                           language === "zh" ? "搜索..." : "Search...";

  const emptyText = language === "en" ? "No results found." :
                   language === "ru" ? "Ничего не найдено." :
                   language === "es" ? "Sin resultados." :
                   language === "fr" ? "Aucun résultat." :
                   language === "de" ? "Keine Ergebnisse." :
                   language === "zh" ? "未找到结果。" : "No results found.";

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-full justify-between"
        >
          {value || placeholder}
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-full p-0">
        <Command>
          <CommandInput placeholder={searchPlaceholder} />
          <CommandEmpty>{emptyText}</CommandEmpty>
          <CommandGroup className="max-h-64 overflow-auto">
            {options.map((option) => (
              <CommandItem
                key={option}
                value={option}
                onSelect={(currentValue) => {
                  onChange(currentValue === value.toLowerCase() ? "" : option);
                  setOpen(false);
                }}
              >
                <Check
                  className={cn(
                    "mr-2 h-4 w-4",
                    value === option ? "opacity-100" : "opacity-0"
                  )}
                />
                {option}
              </CommandItem>
            ))}
          </CommandGroup>
        </Command>
      </PopoverContent>
    </Popover>
  );
}