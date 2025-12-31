import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

export default function Hero() {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language;
  const isRTL = currentLang === "ar";
  const navigate = useNavigate();
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary-50 via-white to-secondary-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-grid-pattern"></div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-1/4 left-10 w-20 h-20 bg-primary-200 dark:bg-primary-800 rounded-full opacity-20 animate-float"></div>
      <div
        className="absolute top-1/3 right-10 w-32 h-32 bg-secondary-200 dark:bg-secondary-800 rounded-full opacity-20 animate-float"
        style={{ animationDelay: "1s" }}
      ></div>
      <div
        className="absolute bottom-1/4 left-1/4 w-16 h-16 bg-primary-300 dark:bg-primary-700 rounded-full opacity-20 animate-float"
        style={{ animationDelay: "2s" }}
      ></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div
          className={`text-center ${isRTL ? "font-arabic" : "font-english"}`}
        >
          {/* Main Title */}
          <h1
            className={`
            text-4xl sm:text-5xl lg:text-6xl font-bold pb-8 animate-fade-in
            bg-gradient-to-br from-primary-600 via-primary-700 to-secondary-600 dark:from-primary-400 dark:via-primary-500 dark:to-secondary-400
            bg-clip-text text-transparent leading-tight
          `}
          >
            {t("hero.title")}
          </h1>

          {/* Subtitle */}
          <h2
            className={`text-xl sm:text-2xl lg:text-3xl font-semibold text-gray-700 dark:text-gray-300 mb-8 animate-slide-up ${
              isRTL ? "font-arabic" : "font-english"
            }`}
          >
            {t("hero.subtitle")}
          </h2>

          {/* Description */}
          <p
            className={`text-lg text-gray-600 dark:text-gray-400 mb-12 max-w-4xl mx-auto leading-relaxed animate-slide-up ${
              isRTL ? "font-arabic" : "font-english"
            }`}
            style={{ animationDelay: "0.2s" }}
          >
            {t("hero.description")}
          </p>

          {/* CTA Buttons */}
          <div
            className={`
            flex flex-col sm:flex-row gap-4 justify-center items-center animate-slide-up
            ${isRTL ? "sm:flex-row-reverse" : ""}
          `}
            style={{ animationDelay: "0.4s" }}
          >
            <button
              onClick={() => navigate(`/${currentLang}/contact`)}
              className={`
                group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r 
                from-primary-600 to-primary-700 dark:from-primary-500 dark:to-primary-600 
                text-white font-semibold rounded-xl
                hover:from-primary-700 hover:to-primary-800 dark:hover:from-primary-600 dark:hover:to-primary-700 
                transform hover:scale-105
                transition-all duration-300 shadow-lg hover:shadow-xl
                ${isRTL ? "flex-row-reverse" : ""}
              `}
            >
              <span className={isRTL ? "font-arabic" : "font-english"}>
                {t("hero.cta")}
              </span>
            </button>

            <button
              onClick={() => navigate(`/${currentLang}/services`)}
              className={`
                group inline-flex items-center gap-3 px-8 py-4 bg-white 
                dark:bg-gray-800 text-primary-600 dark:text-primary-400 font-semibold rounded-xl 
                border-2 border-primary-200 dark:border-primary-700
                hover:border-primary-300 dark:hover:border-primary-600 
                hover:bg-primary-50 dark:hover:bg-primary-900/20 transform hover:scale-105
                transition-all duration-300 shadow-md hover:shadow-lg
                ${isRTL ? "flex-row-reverse" : ""}
              `}
            >
              <span className={isRTL ? "font-arabic" : "font-english"}>
                {t("hero.ctaSecondary")}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-1 h-16 bg-gradient-to-b from-primary-400 dark:from-primary-500 to-transparent rounded-full"></div>
      </div>
    </section>
  );
}
