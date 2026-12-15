// Axtarış sistemləri üçün: hər ixtisasın öz səhifəsi (/xidmetler/:slug), başlığı və təsviri.
// Həm React, həm də build sonrası scripts/seo.mjs bu faylı istifadə edir: yalnız sadə məlumat saxlayın.
import { CATEGORIES, POPULAR_CATEGORIES } from "./data.js";
import PROBLEMS from "./serviceProblems.js";

export const SITE_URL = "https://elustu.netlify.app";
export const SITE_NAME = "Əlüstü";
export const DEFAULT_TITLE = "Əlüstü — Bakıda usta tap: santexnik, elektrikçi, kombi ustası";
export const DEFAULT_DESCRIPTION =
  "Əlüstü (el ustu) ilə Bakıda və bütün Azərbaycanda yaxınlıqdakı ustanı tapın: santexnik, elektrikçi, kombi, kondisioner, mebel ustası. Problemi yazın, xəritədə seçin, zəng edin və sifariş verin.";

const TR = { ə: "e", ı: "i", ö: "o", ü: "u", ş: "s", ç: "c", ğ: "g", İ: "i", Ə: "e", Ö: "o", Ü: "u", Ş: "s", Ç: "c", Ğ: "g" };
export const slugify = (s) =>
  s.replace(/[əıöüşçğİƏÖÜŞÇĞ]/g, (c) => TR[c]).toLowerCase().replace(/\(.*?\)/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// Cümlə ortasında ad. Azərbaycan dilində "İ" → "i": adi toLowerCase() hərfin üstünə artıq nöqtə qoyur
export const lowerName = (name) => (name.startsWith("İT ") ? name : name.charAt(0).toLocaleLowerCase("az") + name.slice(1));

export const SERVICES = CATEGORIES.map((name) => {
  const short = name.replace(/\s*\(.*?\)/, "");
  return {
    name,
    slug: slugify(name),
    popular: POPULAR_CATEGORIES.includes(name),
    title: `${short} Bakıda — yaxınlıqdakı ${lowerName(short)} | Əlüstü`,
    description: `Bakıda və Azərbaycanda ${lowerName(short)} lazımdır? Əlüstü ilə yaxınlıqdakı ustaları xəritədə görün, rəylərə baxın, zəng edin və onlayn sifariş verin.`,
    problems: PROBLEMS[name] || [],
  };
});

export const serviceBySlug = (slug) => SERVICES.find((s) => s.slug === slug);
