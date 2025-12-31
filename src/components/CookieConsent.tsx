import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { Cookie, X } from 'lucide-react';

export default function CookieConsent() {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language;
  const isRTL = currentLang === 'ar';
  const [showConsent, setShowConsent] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('cookieConsent');
    if (!consent) {
      setShowConsent(true);
    }
  }, []);

  const acceptCookies = () => {
    localStorage.setItem('cookieConsent', 'accepted');
    setShowConsent(false);
    
    // Initialize Google Analytics if accepted
    if (window.gtag) {
      window.gtag('consent', 'update', {
        analytics_storage: 'granted'
      });
    }
  };

  const declineCookies = () => {
    localStorage.setItem('cookieConsent', 'declined');
    setShowConsent(false);
    
    // Disable Google Analytics if declined
    if (window.gtag) {
      window.gtag('consent', 'update', {
        analytics_storage: 'denied'
      });
    }
  };

  return (
    <AnimatePresence>
      {showConsent && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className={`
            fixed bottom-4 ${isRTL ? 'right-4' : 'left-4'} max-w-md z-50
            bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700
            p-6 ${isRTL ? 'text-right' : 'text-left'}
          `}
        >
          <div className={`flex items-start gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center flex-shrink-0">
              <Cookie className="w-5 h-5 text-white" />
            </div>
            
            <div className="flex-1">
              <h3 className={`text-lg font-semibold text-gray-900 dark:text-white mb-2 ${currentLang === 'ar' ? 'font-arabic' : 'font-english'}`}>
                {t('cookies.title')}
              </h3>
              <p className={`text-sm text-gray-600 dark:text-gray-300 mb-4 leading-relaxed ${currentLang === 'ar' ? 'font-arabic' : 'font-english'}`}>
                {t('cookies.description')}
              </p>
              
              <div className={`flex gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <button
                  onClick={acceptCookies}
                  className={`px-4 py-2 bg-gradient-to-r from-primary-600 to-secondary-600 text-white rounded-lg hover:from-primary-700 hover:to-secondary-700 transition-colors text-sm font-medium ${isRTL ? 'font-arabic' : 'font-english'}`}
                >
                  {t('cookies.accept')}
                </button>
                <button
                  onClick={declineCookies}
                  className={`px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors text-sm font-medium ${isRTL ? 'font-arabic' : 'font-english'}`}
                >
                  {t('cookies.decline')}
                </button>
              </div>
            </div>
            
            <button
              onClick={declineCookies}
              className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}