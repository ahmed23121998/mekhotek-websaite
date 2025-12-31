import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Star, Quote, Eye } from "lucide-react";
import sayd from "../assets/sayd.jpeg";
import shref from "../assets/shref.jpeg";

export default function Testimonials() {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language;
  const isRTL = currentLang === "ar";

  const testimonials = [
    {
      key: "testimonial1",
      rating: 5,
      avatar: sayd,
      projectLink: "https://stackhubs.com",
    },
    {
      key: "testimonial2",
      rating: 5,
      avatar: shref,
      projectLink: "https://store.stackhubs.com",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
  };

  const testimonialVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section className="py-20 bg-white dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className={`text-center mb-16 ${
            isRTL ? "font-arabic" : "font-english"
          }`}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-6">
            {t("testimonials.title")}
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            {t("testimonials.subtitle")}
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch"
        >
          {testimonials.map((testimonial) => (
            <motion.div
              key={testimonial.key}
              variants={testimonialVariants}
              whileHover={{ scale: 1.02 }}
              className={`bg-gray-50 dark:bg-gray-900 rounded-2xl p-8 shadow-lg hover:shadow-xl
  transition-all duration-300 border border-gray-100 dark:border-gray-700
  relative flex flex-col h-full ${isRTL ? "text-right" : "text-left"}`}
            >
              {/* Quote Icon */}
              <div
                className={`absolute top-6 ${
                  isRTL ? "start-6" : "end-6"
                } opacity-20`}
              >
                <Quote className="w-8 h-8 text-primary-500" />
              </div>

              {/* Rating */}
              <div
                className={`flex gap-1 mb-4 ${
                  isRTL ? "justify-end" : "justify-start"
                }`}
              >
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>

              {/* Testimonial Text */}
              <p
                className={`text-gray-700 dark:text-gray-300 leading-relaxed mb-6 ${
                  isRTL ? "font-arabic" : "font-english"
                }`}
              >
                "{t(`testimonials.items.${testimonial.key}.text`)}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4 mb-4 flex-shrink-0">
                <img
                  src={testimonial.avatar}
                  alt={t(`testimonials.items.${testimonial.key}.name`)}
                  className="w-12 h-12 rounded-full object-cover flex-shrink-0"
                />
                <div className={isRTL ? "text-right" : "text-left"}>
                  <h4
                    className={`font-semibold text-gray-900 dark:text-white ${
                      isRTL ? "font-arabic" : "font-english"
                    }`}
                  >
                    {t(`testimonials.items.${testimonial.key}.name`)}
                  </h4>
                  <p
                    className={`text-sm text-gray-600 dark:text-gray-400 ${
                      isRTL ? "font-arabic" : "font-english"
                    }`}
                  >
                    {t(`testimonials.items.${testimonial.key}.position`)}
                  </p>
                </div>
              </div>

              {/* View Project Button */}
              <button
                onClick={() => window.open(testimonial.projectLink, "_blank")}
                className="px-4 py-2 bg-blue-900 text-white rounded-full font-semibold flex items-center gap-2 justify-center hover:scale-105 transform transition-all mt-auto mx-auto"
              >
                <Eye className="w-4 h-4" />
                {t("testimonials.viewProjects")}
              </button>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
