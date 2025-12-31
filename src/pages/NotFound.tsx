import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { Home } from "lucide-react";

export default function NotFound() {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language;
  const isRTL = currentLang === "ar";

  return (
    <div
      className={`min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 ${
        currentLang === "ar" ? "font-arabic" : "font-english"
      }`}
    >
      <div className="max-w-lg mx-auto text-center px-4">
        {/* 404 Number */}
        <div className="text-8xl font-bold text-gray-300 dark:text-gray-600 mb-8">
          404
        </div>

        {/* Title */}
        <h1 className={`text-3xl font-bold text-gray-900 dark:text-white mb-4 ${isRTL ? 'font-arabic' : 'font-english'}`}>
          {t("notFound.title")}
        </h1>

        {/* Description */}
        <p className={`text-gray-600 dark:text-gray-400 mb-8 leading-relaxed ${isRTL ? 'font-arabic' : 'font-english'}`}>
          {t("notFound.description")}
        </p>

        {/* Back to Home Button */}
        <Link
          to={`/${currentLang}`}
          className={`
            group inline-flex items-center gap-3 px-8 py-4 
            bg-gradient-to-r from-primary-600 to-secondary-600 dark:from-primary-500 dark:to-secondary-500
            text-white font-semibold rounded-xl
            hover:from-primary-700 hover:to-secondary-700 dark:hover:from-primary-600 dark:hover:to-secondary-600
            transform hover:scale-105 transition-all duration-300 
            shadow-lg hover:shadow-xl
            ${isRTL ? "flex-row-reverse" : ""}
          `}
        >
          <Home className={`w-5 h-5 ${isRTL ? 'order-2' : ''}`} />
          <span className={isRTL ? 'font-arabic' : 'font-english'}>{t("notFound.backHome")}</span>
        </Link>

        {/* Decorative Elements */}
        <div className="mt-16 opacity-20">
          <div className="w-32 h-32 bg-gradient-to-br from-primary-400 to-secondary-400 dark:from-primary-600 dark:to-secondary-600 rounded-full mx-auto animate-float"></div>
        </div>
      </div>
    </div>
  );
}
