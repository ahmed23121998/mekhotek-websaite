import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import ar from '../locales/ar.json';
import en from '../locales/en.json';

const resources = {
  ar: {
    translation: ar
  },
  en: {
    translation: en
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'ar',
    debug: process.env.NODE_ENV === 'development',

    interpolation: {
      escapeValue: false,
    },

    detection: {
      order: ['path', 'localStorage', 'htmlTag', 'navigator'],
      lookupFromPathIndex: 0,
      checkWhitelist: true,
    },

    react: {
      useSuspense: false,
    }
  });

// Set initial direction on load
const setInitialDirection = () => {
  const savedLang = localStorage.getItem('i18nextLng') || 'ar';
  const lang = ['ar', 'en'].includes(savedLang) ? savedLang : 'ar';
  const isRTL = lang === 'ar';
  
  document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
  document.documentElement.lang = lang;
  document.body.className = `${isRTL ? 'rtl' : 'ltr'} lang-${lang}`;
};

// Set direction when language changes
i18n.on('languageChanged', (lng: string) => {
  const isRTL = lng === 'ar';
  document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
  document.documentElement.lang = lng;
  
  // Update body classes
  document.body.className = document.body.className
    .replace(/\b(rtl|ltr|lang-ar|lang-en)\b/g, '')
    .trim();
  document.body.className += ` ${isRTL ? 'rtl' : 'ltr'} lang-${lng}`;
  document.body.className = document.body.className.trim();
});

// Set initial direction
setInitialDirection();

export default i18n;