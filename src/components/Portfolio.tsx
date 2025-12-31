import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Eye } from "lucide-react";
import project1_image from "../assets/project1.PNG";
import project2_image from "../assets/StackHubs.PNG";
export default function Portfolio() {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language;
  const isRTL = currentLang === "ar";

  const projects = [
    {
      key: "project1",
      image: project1_image,
      category: "E-commerce",
      live: "https://store.stackhubs.com",
    },
    {
      key: "project2",
      image:
        "https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=600",
      category: "Mobile App",
      live: "https://project1-demo.com",
    },
    {
      key: "project3",
      image: project2_image,
      category: "Web App",
      live: "https://project1-demo.com",
    },
    {
      key: "project4",
      image:
        "https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=600",
      category: "Landing Page",
      live: "https://project1-demo.com",
    },
    {
      key: "project5",
      image:
        "https://images.pexels.com/photos/574071/pexels-photo-574071.jpeg?auto=compress&cs=tinysrgb&w=600",
      category: "CRM System",
      live: "https://project1-demo.com",
    },
    {
      key: "project6",
      image:
        "https://images.pexels.com/photos/270632/pexels-photo-270632.jpeg?auto=compress&cs=tinysrgb&w=600",
      category: "AI Chatbot",
      live: "https://project1-demo.com",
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

  const projectVariants = {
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
            {t("portfolio.title")}
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            {t("portfolio.subtitle")}
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projects.map((project) => (
            <motion.div
              key={project.key}
              variants={projectVariants}
              whileHover={{ scale: 1.02 }}
              className="group bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300"
            >
              {/* Project Image */}
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={t(`portfolio.projects.${project.key}.title`)}
                  className="w-full h-48 object-fill group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors"
                  >
                    <Eye className="w-5 h-5 text-white" />
                    <span className="text-white text-sm font-medium">
                      Live Demo
                    </span>
                  </a>
                </div>
              </div>

              {/* Project Info */}
              <div className={`p-6 ${isRTL ? "text-right" : "text-left"}`}>
                <div className={`flex items-center justify-between mb-3`}>
                  <span
                    className={`px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium ${
                      isRTL ? "font-arabic" : "font-english"
                    }`}
                  >
                    {project.category}
                  </span>
                </div>
                <h3
                  className={`text-xl font-semibold text-gray-900 dark:text-white mb-2 ${
                    currentLang === "ar" ? "font-arabic" : "font-english"
                  }`}
                >
                  {t(`portfolio.projects.${project.key}.title`)}
                </h3>
                <p
                  className={`text-gray-600 dark:text-gray-300 text-sm leading-relaxed ${
                    currentLang === "ar" ? "font-arabic" : "font-english"
                  }`}
                >
                  {t(`portfolio.projects.${project.key}.description`)}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
