import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

import ar from "./locals/ar/translation.json";
import en from "./locals/en/translation.json";

i18n
  .use(LanguageDetector) 
  .use(initReactI18next) 
  .init({
    resources: {
      ar: {
        translation: ar,
      },
      en: {
        translation: en,
      },
    },
    lng :"en" ,
    fallbackLng: "en", 
    debug: true,
    interpolation: {
      escapeValue: false, 
    },
  });

export default i18n;


