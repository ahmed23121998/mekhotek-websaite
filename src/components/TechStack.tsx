import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";

export default function TechStack() {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language;
  const isRTL = currentLang === "ar";

  const techCategories = [
    {
      key: "frontend",
      technologies: ["React", "Angular", "Next.js",'TypeScript', "Tailwind CSS"],
    },
    {
      key: "backend",
      technologies: ["Node.js", "Python", "PHP", "Express.js"],
    },
    {
      key: "mobile",
      technologies: ["React Native", "Flutter", "iOS", "Android"],
    },
    {
      key: "database",
      technologies: ["MongoDB", "PostgreSQL", "MySQL", "Firebase", "Redis"],
    },
    {
      key: "cloud",
      technologies: ["AWS", "Google Cloud", "Azure", "Vercel", "Netlify"],
    },
    {
      key: "tools",
      technologies: ["Git", "Docker", "Figma", "Postman", "VS Code"],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const categoryVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
            {t("techStack.title")}
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            {t("techStack.subtitle")}
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {techCategories.map((category) => (
            <motion.div
              key={category.key}
              variants={categoryVariants}
              whileHover={{ scale: 1.02 }}
              className={`
                bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-xl
                transition-all duration-300 border border-gray-100 dark:border-gray-700
                ${isRTL ? "text-right" : "text-left"}
              `}
            >
              <h3
                className={`text-xl font-semibold text-gray-900 dark:text-white mb-6 ${
                  currentLang === "ar" ? "font-arabic" : "font-english"
                }`}
              >
                {t(`techStack.categories.${category.key}`)}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.technologies.map((tech, index) => (
                  <motion.span
                    key={tech}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.05 }}
                    className="px-3 py-2 bg-gradient-to-r from-primary-100 to-secondary-100 dark:from-primary-900/30 dark:to-secondary-900/30 text-primary-700 dark:text-primary-300 rounded-lg text-sm font-medium cursor-default"
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
