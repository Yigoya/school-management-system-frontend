import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// Import language resources
import en from './locales/en/index';
import am from './locales/am';
import or from './locales/or';

// Initialize i18next
i18n
  .use(initReactI18next)
  .init({
    resources: {
      en,
      am,
      or,
    },
    lng: localStorage.getItem('language') || 'en', // default language
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false, // React already does escaping
    },
  });

export default i18n; 