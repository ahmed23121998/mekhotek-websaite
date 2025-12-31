// import { useState } from 'react';
// import { useTranslation } from 'react-i18next';
// import { motion, AnimatePresence } from 'framer-motion';
// import { ChevronDown } from 'lucide-react';

// export default function FAQ() {
//   const { t, i18n } = useTranslation();
//   const currentLang = i18n.language;
//   const isRTL = currentLang === 'ar';
//   const [openIndex, setOpenIndex] = useState<number | null>(null);

//   const faqs = [
//     { key: 'faq1' },
//     { key: 'faq2' },
//     { key: 'faq3' },
//     { key: 'faq4' },
//     { key: 'faq5' },
//     { key: 'faq6' }
//   ];

//   const toggleFAQ = (index: number) => {
//     setOpenIndex(openIndex === index ? null : index);
//   };

//   return (
//     <section className="py-20 bg-white dark:bg-gray-800">
//       <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
//         <motion.div 
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.6 }}
//           className={`text-center mb-16 ${isRTL ? 'font-arabic' : 'font-english'}`}
//         >
//           <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-6">
//             {t('faq.title')}
//           </h2>
//           <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
//             {t('faq.subtitle')}
//           </p>
//         </motion.div>

//         <div className="space-y-4">
//           {faqs.map((faq, index) => (
//             <motion.div
//               key={faq.key}
//               initial={{ opacity: 0, y: 20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ delay: index * 0.1 }}
//               className="bg-gray-50 dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-700 overflow-hidden"
//             >
//               <button
//                 onClick={() => toggleFAQ(index)}
//                 className={`
//                   w-full px-6 py-4 text-left hover:bg-gray-100 dark:hover:bg-gray-800 
//                   transition-colors duration-200 flex items-center justify-between
//                   ${isRTL ? 'text-right flex-row-reverse' : ''}
//                 `}
//               >
//                 <h3 className={`text-lg font-semibold text-gray-900 dark:text-white ${currentLang === 'ar' ? 'font-arabic' : 'font-english'}`}>
//                   {t(`faq.items.${faq.key}.question`)}
//                 </h3>
//                 <motion.div
//                   animate={{ rotate: openIndex === index ? 180 : 0 }}
//                   transition={{ duration: 0.2 }}
//                 >
//                   <ChevronDown className="w-5 h-5 text-gray-500 dark:text-gray-400" />
//                 </motion.div>
//               </button>
              
//               <AnimatePresence>
//                 {openIndex === index && (
//                   <motion.div
//                     initial={{ height: 0, opacity: 0 }}
//                     animate={{ height: 'auto', opacity: 1 }}
//                     exit={{ height: 0, opacity: 0 }}
//                     transition={{ duration: 0.3 }}
//                     className="overflow-hidden"
//                   >
//                     <div className={`px-6 pb-4 text-gray-600 dark:text-gray-300 leading-relaxed ${isRTL ? 'text-right font-arabic' : 'text-left font-english'}`}>
//                       {t(`faq.items.${faq.key}.answer`)}
//                     </div>
//                   </motion.div>
//                 )}
//               </AnimatePresence>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }