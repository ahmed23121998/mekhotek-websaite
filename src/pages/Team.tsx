import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import SEOMeta from "../components/SEOMeta";
import {
  Github,
  Linkedin,
  Mail,
  Code,
  Palette,
  Database,
  Smartphone,
} from "lucide-react";
import moaz from "../assets/moaz.jpeg";

export default function Team() {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language;
  const isRTL = currentLang === "ar";

  const teamMembers = [
    {
      key: "member1",
      image:
        "https://lh3.googleusercontent.com/a/ACg8ocK_V8gsuLv8oUs7KU1ppdNSsIi3RMqFUDpgC_97l5Yy2zHC5o1yNA=s288-c-no",
      specialties: [Code, Database],
      social: {
        github: "https://github.com/mokhtarjo21",
        linkedin: "https://www.linkedin.com/in/elmokhtar-ahmed/",
        email: "mekhotek@gmail.com",
      },
    },
    {
      key: "member2",
      image: moaz,
      specialties: [Palette, Code],
      social: {
        github: "https://github.com/MWK-MeZo",
        linkedin: "https://www.linkedin.com/in/moaz-wahed/",
        email: "MoazWahed.work@gmail.com",
      },
    },
    {
      key: "member3",
      image: "https://ahmedkhaled.store/assets/my_image.webp",
      specialties: [Smartphone, Code],
      social: {
        github: "https://github.com/ahmed23121998?tab=repositories",
        linkedin: "https://www.linkedin.com/in/ahmed-khaled-khalf/",
        email: "ahmedkhaledkhalef.job@gmail.com",
      },
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const memberVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <>
      <SEOMeta page="team" />
      <div
        className={`min-h-screen pt-16 ${
          isRTL ? "font-arabic" : "font-english"
        }`}
      >
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-primary-50 to-secondary-50 dark:from-gray-900 dark:to-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className={`text-start max-w-4xl`}
            >
              <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6">
                {t("seo.teammekho.title")}
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
                {t("seo.teammekho.subtitle")}
              </p>
            </motion.div>
          </div>
        </section>

        {/* Team Members */}
        <section className="py-20 bg-white dark:bg-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 items-stretch"
            >
              {teamMembers.map((member) => (
                <motion.div
                  key={member.key}
                  variants={memberVariants}
                  whileHover={{ scale: 1.05 }}
                  className={`
                    bg-gray-50 dark:bg-gray-900 rounded-2xl p-6 shadow-lg hover:shadow-xl
                    transition-all duration-300 border border-gray-100 dark:border-gray-700
                    text-center flex flex-col h-full
                  `}
                >
                  {/* Profile Image */}
                  <div className="relative mb-6">
                    <img
                      src={member.image}
                      alt={t(`seo.teammekho.members.${member.key}.name`)}
                      className="w-24 h-24 rounded-full object-cover mx-auto shadow-lg"
                    />
                    <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 flex gap-1">
                      {member.specialties.map((Specialty, index) => (
                        <div
                          key={index}
                          className="w-8 h-8 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-full flex items-center justify-center"
                        >
                          <Specialty className="w-4 h-4 text-white" />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Member Info */}
                  <h3
                    className={`text-xl font-semibold text-gray-900 dark:text-white mb-2 ${
                      isRTL ? "font-arabic" : "font-english"
                    }`}
                  >
                    {t(`seo.teammekho.members.${member.key}.name`)}
                  </h3>
                  <p
                    className={`text-primary-600 dark:text-primary-400 font-medium mb-3 ${
                      isRTL ? "font-arabic" : "font-english"
                    }`}
                  >
                    {t(`seo.teammekho.members.${member.key}.position`)}
                  </p>
                  <p
                    className={`text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-4 ${
                      isRTL ? "font-arabic" : "font-english"
                    }`}
                  >
                    {t(`seo.teammekho.members.${member.key}.bio`)}
                  </p>

                  {/* Skills */}
                  <div className="mb-4">
                    <div className="flex flex-wrap gap-2 justify-center">
                      {t(`seo.teammekho.members.${member.key}.skills`, {
                        returnObjects: true,
                      }).map((skill: string, index: number) => (
                        <span
                          key={index}
                          className="px-2 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-xs font-medium"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Social Links */}
                  <div
                    className={`flex justify-center gap-3 mt-auto ${
                      isRTL ? "flex-row-reverse" : ""
                    }`}
                  >
                    {member.social.github && (
                      <a
                        href={member.social.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors"
                        aria-label="GitHub"
                      >
                        <Github className="w-5 h-5" />
                      </a>
                    )}
                    {member.social.linkedin && (
                      <a
                        href={member.social.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                        aria-label="LinkedIn"
                      >
                        <Linkedin className="w-5 h-5" />
                      </a>
                    )}
                    {member.social.email && (
                      <a
                        href={`mailto:${member.social.email}`}
                        className="p-2 text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                        aria-label="Email"
                      >
                        <Mail className="w-5 h-5" />
                      </a>
                    )}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
}
