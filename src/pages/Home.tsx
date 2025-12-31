import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import Hero from "../components/Hero";
import ServiceCard from "../components/ServiceCard";
import WhatsAppButton from "../components/WhatsAppButton";
import SEOMeta from "../components/SEOMeta";
import WhyUs from "../components/WhyUs";
import HowWeWork from "../components/HowWeWork";
import TechStack from "../components/TechStack";
import Testimonials from "../components/Testimonials";
import Portfolio from "../components/Portfolio";
import {
  ShoppingCart,
  Smartphone,
  TrendingUp,
  LayoutGrid as Layout,
  Zap,
} from "lucide-react";

export default function Home() {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language;
  const isRTL = currentLang === "ar";
  const services = [
    {
      key: "salesSystems",
      icon: TrendingUp,
      features: Array.from({ length: 4 }, (_, i) => i),
    },
    {
      key: "mobileWeb",
      icon: Smartphone,
      features: Array.from({ length: 4 }, (_, i) => i),
    },
    {
      key: "ecommerce",
      icon: ShoppingCart,
      features: Array.from({ length: 4 }, (_, i) => i),
    },
    {
      key: "landing",
      icon: Layout,
      features: Array.from({ length: 4 }, (_, i) => i),
    },
    {
      key: "aiChatbot",
      icon: Zap,
      features: Array.from({ length: 4 }, (_, i) => i),
    },
  ];

  return (
    <>
      <SEOMeta page="home" />
      <div className={currentLang === "ar" ? "font-arabic" : "font-english"}>
        {/* Hero Section */}
        <Hero />

        {/* Services Section */}
        <section className="py-20 bg-gray-50 dark:bg-gray-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div
              className={`text-center mb-16 ${
                isRTL ? "font-arabic" : "font-english"
              }`}
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-6">
                {t("services.title")}
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
                {t("services.subtitle")}
              </p>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
                {" "}
                {services.map((service) => (
                  <ServiceCard
                    key={service.key}
                    serviceKey={service.key}
                    icon={service.icon}
                    features={service.features}
                  />
                ))}
              </div>
            </div>

            {/* CTA Section */}
            <div className="text-center mt-16">
              <Link
                to={`/${currentLang}/services`}
                className={`
                  inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r 
                  from-primary-600 to-secondary-600 dark:from-primary-500 dark:to-secondary-500 
                  text-white font-semibold rounded-xl
                  hover:from-primary-700 hover:to-secondary-700 dark:hover:from-primary-600 dark:hover:to-secondary-600 
                  transform hover:scale-105
                  transition-all duration-300 shadow-lg hover:shadow-xl
                  ${isRTL ? "flex-row-reverse font-arabic" : "font-english"}
                `}
              >
                <span>{t("hero.ctaSecondary")}</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Why Us Section */}
        <WhyUs />

        {/* How We Work Section */}
        <HowWeWork />

        {/* Tech Stack Section */}
        <TechStack />

        {/* Portfolio Section */}
        <Portfolio />

        {/* Testimonials Section */}
        <Testimonials />

        <WhatsAppButton />
      </div>
    </>
  );
}
