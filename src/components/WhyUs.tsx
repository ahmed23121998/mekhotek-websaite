import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Shield, Zap, Award, Users, Lightbulb, Headphones as HeadphonesIcon } from 'lucide-react';

export default function WhyUs() {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language;
  const isRTL = currentLang === 'ar';

  const advantages = [
    { icon: Shield, key: 'security', color: 'from-blue-500 to-blue-600' },
    { icon: Zap, key: 'speed', color: 'from-yellow-500 to-orange-500' },
    { icon: Award, key: 'experience', color: 'from-purple-500 to-purple-600' },
    { icon: Users, key: 'quality', color: 'from-green-500 to-green-600' },
    { icon: Lightbulb, key: 'innovation', color: 'from-pink-500 to-red-500' },
    { icon: HeadphonesIcon, key: 'support', color: 'from-indigo-500 to-blue-500' }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <section className="py-10 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className={`text-center mb-16 ${isRTL ? 'font-arabic' : 'font-english'}`}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-6">
            {t('whyUs.title')}
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            {t('whyUs.subtitle')}
          </p>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {advantages.map((advantage, index) => (
            <motion.div
              key={advantage.key}
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              className={`
                bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-xl
                transition-all duration-300 border border-gray-100 dark:border-gray-700
                ${isRTL ? 'text-right' : 'text-left'}
              `}
            >
              <div className={`w-16 h-16 bg-gradient-to-br ${advantage.color} rounded-2xl flex items-center justify-center mb-6`}>
                <advantage.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className={`text-xl font-semibold text-gray-900 dark:text-white mb-4 ${currentLang === 'ar' ? 'font-arabic' : 'font-english'}`}>
                {t(`whyUs.advantages.${advantage.key}.title`)}
              </h3>
              <p className={`text-gray-600 dark:text-gray-300 leading-relaxed ${currentLang === 'ar' ? 'font-arabic' : 'font-english'}`}>
                {t(`whyUs.advantages.${advantage.key}.description`)}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}