import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Menu, X } from "lucide-react";
import LanguageSwitcher from "./LanguageSwitcher";
import ThemeToggle from "./ThemeToggle";
import { motion } from "framer-motion";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const { t, i18n } = useTranslation();
  const currentLang = i18n.language;
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navigation = [
    { key: "home", href: `/${currentLang}` },
    { key: "team", href: `/${currentLang}/team` },
    { key: "services", href: `/${currentLang}/services` },
    { key: "contact", href: `/${currentLang}/contact` },
  ];

  const isActive = (href: string) => {
    if (href === `/${currentLang}`) {
      return (
        location.pathname === href || location.pathname === `/${currentLang}/`
      );
    }
    return location.pathname.startsWith(href);
  };

  // دالة الانتقال للصفحة الرئيسية مع تمرير للأعلى
  const goHome = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (
      location.pathname === `/${currentLang}` ||
      location.pathname === `/${currentLang}/`
    ) {
      // إذا في الهوم، فقط تمرير للأعلى
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      // إذا في صفحة أخرى، الانتقال للهوم ثم تمرير للأعلى بعد قليل
      navigate(`/${currentLang}`);
      setTimeout(() => window.scrollTo({ top: 0, behavior: "smooth" }), 50);
    }
    setIsMenuOpen(false);
  };

  return (
    <motion.header
      className={`
        fixed top-0 left-0 right-0 z-50 backdrop-blur-sm transition-all duration-300
        ${
          isScrolled
            ? "bg-white dark:bg-gray-900 shadow-lg"
            : "bg-white/80 dark:bg-gray-900"
        }
      `}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link
            to={`/${currentLang}`}
            onClick={goHome}
            className={`flex items-center gap-3 hover:opacity-80 transition-opacity ${
              currentLang === "ar" ? "flex-row-reverse" : ""
            }`}
          >
            <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-lg flex items-center justify-center">
              <img
                src="https://yt3.ggpht.com/HL6KHyhV_jcL-vHu6ak405rrwEtdPAldfzcXG2cTTfc4VESA1mzoTOLsz_w9pZ0vLsnIuEB1CQ=s600-c-k-c0x00ffffff-no-rj-rp-mo"
                className="w-5 h-5 text-white"
              />
            </div>
            <span
              className={`text-xl font-bold text-gray-900 ${
                currentLang === "ar" ? "font-arabic" : "font-english"
              } dark:text-white`}
            >
              {currentLang === "ar" ? "ميخوتك" : "Mekhotek"}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navigation.map((item) => (
              <Link
                key={item.key}
                to={item.href}
                onClick={(e) => item.key === "home" && goHome(e)}
                className={`
                  text-sm font-medium transition-colors duration-200
                  ${currentLang === "ar" ? "font-arabic" : "font-english"}
                  ${
                    isActive(item.href)
                      ? "text-primary-600 dark:text-primary-400 border-b-2 border-primary-600 dark:border-primary-400"
                      : "text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400"
                  }
                `}
              >
                {t(`nav.${item.key}`)}
              </Link>
            ))}
          </nav>

          {/* Theme & Language & Mobile Menu */}
          <div
            className={`flex items-center gap-4 ${
              currentLang === "ar" ? "flex-row-reverse" : ""
            }`}
          >
            <ThemeToggle />
            <LanguageSwitcher />
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-lg text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <motion.div
            className="md:hidden py-4 border-t border-gray-200 dark:border-gray-700 bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
          >
            <nav className="flex flex-col gap-4">
              {navigation.map((item) => (
                <Link
                  key={item.key}
                  to={item.href}
                  onClick={(e) => {
                    setIsMenuOpen(false);
                    item.key === "home" && goHome(e);
                  }}
                  className={`
                    text-base font-medium px-4 py-2 rounded-lg transition-colors duration-200
                    ${
                      currentLang === "ar"
                        ? "font-arabic text-right"
                        : "font-english text-left"
                    }
                    ${
                      isActive(item.href)
                        ? "text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-900/20"
                        : "text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-gray-50 dark:hover:bg-gray-800"
                    }
                  `}
                >
                  {t(`nav.${item.key}`)}
                </Link>
              ))}
            </nav>
          </motion.div>
        )}
      </div>
    </motion.header>
  );
}
