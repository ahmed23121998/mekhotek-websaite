import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

/**
 * Hook to manage document direction (RTL/LTR) based on current language
 * This ensures the direction is always in sync with the language
 */
export function useDirection() {
  const { i18n } = useTranslation();

  useEffect(() => {
    const updateDirection = (lang: string) => {
      const isRTL = lang === 'ar';
      const direction = isRTL ? 'rtl' : 'ltr';

      // Update HTML element direction and language
      document.documentElement.dir = direction;
      document.documentElement.lang = lang;

      // Update body classes for additional styling hooks
      document.body.className = document.body.className
        .replace(/\b(rtl|ltr|lang-ar|lang-en)\b/g, '')
        .trim();
      document.body.className += ` ${direction} lang-${lang}`;
      document.body.className = document.body.className.trim();
    };

    // Set initial direction
    updateDirection(i18n.language);

    // Listen for language changes
    const handleLanguageChanged = (lng: string) => {
      updateDirection(lng);
    };

    i18n.on('languageChanged', handleLanguageChanged);

    // Cleanup
    return () => {
      i18n.off('languageChanged', handleLanguageChanged);
    };
  }, [i18n]);

  return {
    isRTL: i18n.language === 'ar',
    direction: i18n.language === 'ar' ? 'rtl' : 'ltr',
    language: i18n.language,
  };
}

