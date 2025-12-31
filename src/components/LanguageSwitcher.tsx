import { useTranslation } from 'react-i18next';
import { useNavigate, useLocation } from 'react-router-dom';
import { Globe } from 'lucide-react';

export default function LanguageSwitcher() {
  const { i18n, t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();

  const toggleLanguage = () => {
    const currentLang = i18n.language;
    const newLang = currentLang === 'ar' ? 'en' : 'ar';
    
    // Change the language first (this will trigger direction update via i18n listener)
    i18n.changeLanguage(newLang);
    
    // Extract the current path without language prefix
    const pathWithoutLang = location.pathname.replace(/^\/(ar|en)/, '') || '/';
    
    // Navigate to the new language path
    navigate(`/${newLang}${pathWithoutLang}`);
  };

  return (
    <button
      onClick={toggleLanguage}
      className={`
        flex items-center gap-2 px-4 py-2 rounded-lg border
        bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm 
        border-gray-200 dark:border-gray-700
        hover:bg-primary-50 dark:hover:bg-primary-900/20 
        hover:border-primary-300 dark:hover:border-primary-600
        transition-all duration-200 text-sm font-medium
        text-gray-700 dark:text-gray-200
        ${i18n.language === 'ar' ? 'font-arabic' : 'font-english'}
      `}
      aria-label={`Switch to ${i18n.language === 'ar' ? 'English' : 'Arabic'}`}
    >
      <Globe className="w-4 h-4" />
      <span>{t('nav.language')}</span>
    </button>
  );
}