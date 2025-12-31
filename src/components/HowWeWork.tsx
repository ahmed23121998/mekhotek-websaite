import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Search, Palette, Code, Rocket } from 'lucide-react';

export default function HowWeWork() {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language;
  const isRTL = currentLang === 'ar';

  const steps = [
    { icon: Search, key: 'analysis', number: 1 },
    { icon: Palette, key: 'design', number: 2 },
    { icon: Code, key: 'development', number: 3 },
    { icon: Rocket, key: 'launch', number: 4 }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const stepVariants = {
    hidden: { opacity: 0, x: isRTL ? 50 : -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6
      }
    }
  };

  return (
    <section className="py-10 bg-white dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className={`text-center mb-16 ${isRTL ? 'font-arabic' : 'font-english'}`}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-6">
            {t('howWeWork.title')}
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            {t('howWeWork.subtitle')}
          </p>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="relative"
        >
          {/* Progress Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-gray-200 dark:bg-gray-700 transform -translate-y-1/2">
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: '100%' }}
              viewport={{ once: true }}
              transition={{ duration: 2, delay: 0.5 }}
              className="h-full bg-gradient-to-r from-primary-500 to-secondary-500"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.key}
                variants={stepVariants}
                className={`relative ${isRTL ? 'text-right' : 'text-left'}`}
              >
                <div className="flex flex-col items-center">
                  {/* Step Number */}
                  <motion.div 
                    whileHover={{ scale: 1.1 }}
                    className="relative z-10 w-20 h-20 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-full flex items-center justify-center mb-6 shadow-lg"
                  >
                    <step.icon className="w-8 h-8 text-white" />
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center text-sm font-bold text-primary-600 dark:text-primary-400 border-2 border-primary-500">
                      {step.number}
                    </div>
                  </motion.div>

                  {/* Content */}
                  <div className="text-center">
                    <h3 className={`text-xl font-semibold text-gray-900 dark:text-white mb-4 ${currentLang === 'ar' ? 'font-arabic' : 'font-english'}`}>
                      {t(`howWeWork.steps.${step.key}.title`)}
                    </h3>
                    <p className={`text-gray-600 dark:text-gray-300 leading-relaxed ${currentLang === 'ar' ? 'font-arabic' : 'font-english'}`}>
                      {t(`howWeWork.steps.${step.key}.description`)}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}