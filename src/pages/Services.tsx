import { useTranslation } from 'react-i18next';
import ServiceCard from '../components/ServiceCard';
import SEOMeta from '../components/SEOMeta';
import { ShoppingCart, Smartphone, TrendingUp, LayoutGrid as Layout, Zap } from 'lucide-react';

export default function Services() {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language;
  const isRTL = currentLang === 'ar';

  const services = [
    { key: 'salesSystems', icon: TrendingUp, features: Array.from({ length: 4 }, (_, i) => i) },
    { key: 'mobileWeb', icon: Smartphone, features: Array.from({ length: 4 }, (_, i) => i) },
    { key: 'ecommerce', icon: ShoppingCart, features: Array.from({ length: 4 }, (_, i) => i) },
    { key: 'landing', icon: Layout, features: Array.from({ length: 4 }, (_, i) => i) },
    { key: 'aiChatbot', icon: Zap, features: Array.from({ length: 4 }, (_, i) => i) },
  ];

  return (
    <>
      <SEOMeta page="services" />
      <div className={`min-h-screen pt-16 ${currentLang === 'ar' ? 'font-arabic' : 'font-english'}`}>
        {/* Hero Section */}
        <section className="py-10 bg-gradient-to-br from-primary-50 to-secondary-50 dark:from-gray-900 dark:to-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className={`text-start max-w-4xl px-4`}>
              <h1 className={`text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white pb-8 ${isRTL ? 'font-arabic' : 'font-english'}`}>
                {t('services.title')}
              </h1>
              <p className={`text-lg text-gray-600 dark:text-gray-400 leading-relaxed ${isRTL ? 'font-arabic' : 'font-english'}`}>
                {t('services.subtitle')}
              </p>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-10 bg-white dark:bg-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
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
        </section>

      </div>
    </>
  );
}