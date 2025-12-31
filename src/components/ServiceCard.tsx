import { useTranslation } from "react-i18next";
import { Link, useNavigate } from "react-router-dom";
import {
  Video as LucideIcon,
  ArrowRight,
  ArrowLeft,
  CheckCircle,
} from "lucide-react";

interface ServiceCardProps {
  serviceKey: string;
  icon: LucideIcon;
  features?: string[];
}

export default function ServiceCard({
  serviceKey,
  icon: Icon,
  features,
}: ServiceCardProps) {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language;
  const isRTL = currentLang === "ar";
  const navigate = useNavigate();
  return (
    <div
      className={`
      group bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-2xl 
      transform hover:-translate-y-2 transition-all duration-300
      border border-gray-100 dark:border-gray-700 hover:border-primary-200 dark:hover:border-primary-600
    `}
    >
      {/* Icon */}
      <div
        className={`
        inline-flex items-center justify-center w-16 h-16 mb-6
        bg-gradient-to-br from-primary-500 to-secondary-500 
        rounded-2xl shadow-lg group-hover:scale-110 transition-transform duration-300
      `}
      >
        <Icon className="w-8 h-8 text-white" />
      </div>

      {/* Title */}
      <h3
        className={`
        text-2xl font-bold text-gray-900 dark:text-white mb-4 
        group-hover:text-primary-600 dark:group-hover:text-primary-400
        transition-colors duration-300
        ${isRTL ? "font-arabic" : "font-english"}
      `}
      >
        {t(`services.${serviceKey}.title`)}
      </h3>

      {/* Description */}
      <p
        className={`
        text-gray-600 dark:text-gray-300 leading-relaxed mb-6
        ${isRTL ? "font-arabic" : "font-english"}
      `}
      >
        {t(`services.${serviceKey}.description`)}
      </p>

      {/* Features List */}
      {features && (
        <ul className="space-y-3 mb-8">
          {features.map((feature, index) => (
            <li
              key={index}
              className={`
              flex items-start gap-3 text-sm text-gray-600 dark:text-gray-400
            `}
            >
              <CheckCircle className="w-5 h-5 text-secondary-500 flex-shrink-0 mt-0.5" />
              <span>{t(`services.${serviceKey}.features.${index}`)}</span>
            </li>
          ))}
        </ul>
      )}

      {/* CTA Button */}
      <button
        onClick={() => navigate(`/${currentLang}/contact`)}
        className={`
          group/cta inline-flex items-center gap-2 text-primary-600 
          dark:text-primary-400 font-semibold hover:text-primary-700 
          dark:hover:text-primary-300 transition-colors duration-200
        `}
      >
        <span>{t("hero.cta")}</span>
        {isRTL ? (
          <ArrowLeft className="w-4 h-4 group-hover/cta:translate-x-1 transition-transform" />
        ) : (
          <ArrowRight className="w-4 h-4 group-hover/cta:translate-x-1 transition-transform" />
        )}
      </button>
    </div>
  );
}
