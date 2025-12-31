import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language;

  const quickLinks = [
    { key: "home", href: `/${currentLang}` },
    { key: "team", href: `/${currentLang}/team` },
    { key: "services", href: `/${currentLang}/services` },
    { key: "contact", href: `/${currentLang}/contact` },
  ];

  const services = ["salesSystems", "mobileWeb", "ecommerce", "landing"];

  return (
    <footer className="bg-gray-900 dark:bg-gray-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div
            className={`${currentLang === "ar" ? "text-right" : "text-left"}`}
          >
            <div className="flex items-center gap-3 mb-4">
              <Link
                to={`/${currentLang}`}
                onClick={(e) => {
                  // لو المستخدم بالفعل في الهوم
                  if (window.location.pathname === `/${currentLang}`) {
                    e.preventDefault(); // تمنع إعادة التحميل
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }
                }}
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
            </div>
            <p
              className={`text-gray-400 leading-relaxed ${
                currentLang === "ar" ? "font-arabic" : "font-english"
              }`}
            >
              {t("footer.description")}
            </p>
          </div>

          {/* Quick Links */}
          <div
            className={`${currentLang === "ar" ? "text-right" : "text-left"}`}
          >
            <h3
              className={`text-lg font-semibold mb-4 ${
                currentLang === "ar" ? "font-arabic" : "font-english"
              }`}
            >
              {t("footer.quickLinks")}
            </h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.key}>
                  <Link
                    to={link.href}
                    className={`
                      text-gray-400 hover:text-blue-400 transition-colors duration-200
                      ${currentLang === "ar" ? "font-arabic" : "font-english"}
                    `}
                  >
                    {t(`nav.${link.key}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div
            className={`${currentLang === "ar" ? "text-right" : "text-left"}`}
          >
            <h3
              className={`text-lg font-semibold mb-4 ${
                currentLang === "ar" ? "font-arabic" : "font-english"
              }`}
            >
              {t("footer.services")}
            </h3>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service}>
                  <Link
                    to={`/${currentLang}/services`}
                    className={`
                      text-gray-400 hover:text-blue-400 transition-colors duration-200
                      ${currentLang === "ar" ? "font-arabic" : "font-english"}
                    `}
                  >
                    {t(`services.${service}.title`)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div
            className={`${currentLang === "ar" ? "text-right" : "text-left"}`}
          >
            <h3
              className={`text-lg font-semibold mb-4 ${
                currentLang === "ar" ? "font-arabic" : "font-english"
              }`}
            >
              {t("footer.contact")}
            </h3>
            <div className="space-y-3">
              <div className={`flex items-center gap-3`}>
                <MapPin className="w-5 h-5 text-primary-400 flex-shrink-0" />
                <span
                  className={`text-gray-400 ${
                    currentLang === "ar" ? "font-arabic" : "font-english"
                  }`}
                >
                  {t("contact.info.address")}
                </span>
              </div>
              <div className={`flex items-center gap-3 `}>
                <Mail className="w-5 h-5 text-primary-400 flex-shrink-0" />
                <ul className="space-y-1">
                  <li>
                    <a
                      href={`mailto:${t("contact.info.email")}`}
                      className="text-gray-400 hover:text-blue-400 transition-colors duration-200"
                    >
                      {t("contact.info.email")}
                    </a>
                  </li>
                  <li>
                    <a
                      href={`mailto:${t("contact.info.email1")}`}
                      className="text-gray-400 hover:text-blue-400 transition-colors duration-200"
                    >
                      {t("contact.info.email1")}
                    </a>
                  </li>
                </ul>
              </div>
              <div className={`flex items-center gap-3 `}>
                <Phone className="w-5 h-5 text-primary-400 flex-shrink-0" />
                <ul className="space-y-1">
                  <li>
                    <a
                      href={`tel:${t("contact.info.phone")}`}
                      className="text-gray-400 hover:text-blue-400 transition-colors duration-200"
                    >
                      {t("contact.info.phone")}
                    </a>
                  </li>
                  <li>
                    <a
                      href={`tel:${t("contact.info.phone1")}`}
                      className="text-gray-400 hover:text-blue-400 transition-colors duration-200"
                    >
                      {t("contact.info.phone1")}
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 dark:border-gray-700 mt-12 pt-8">
          <div
            className={`flex flex-col sm:flex-row justify-between items-center `}
          >
            <p
              className={`text-gray-400 ${
                currentLang === "ar" ? "font-arabic" : "font-english"
              }`}
            >
              © {new Date().getFullYear()} {t("footer.company")}.{" "}
              {t("footer.rights")}
            </p>
            {/* Add social media links here when available */}
          </div>
        </div>
      </div>
    </footer>
  );
}
