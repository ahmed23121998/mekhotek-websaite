import { useState } from "react";
import { useTranslation } from "react-i18next";
import SEOMeta from "../components/SEOMeta";
import WhatsAppButton from "../components/WhatsAppButton";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { ContactFormData } from "../types";

export default function Contact() {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language;
  const isRTL = currentLang === "ar";

  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "success" | "error"
  >("idle");

  const services = ["salesSystems", "mobileWeb", "ecommerce", "landing"];

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      // TODO: Implement actual form validation
      if (!formData.name || !formData.email || !formData.message) {
        throw new Error("Required fields missing");
      }

      const response = await fetch("//gyuihio0pkoiikuhuiui");
      const result = await response.json();

      if (result.success) {
        setSubmitStatus("success");
        setFormData({
          name: "",
          email: "",
          phone: "",
          service: "",
          message: "",
        });
      } else {
        throw new Error(result.message || "Failed to send message");
      }
    } catch (error) {
      console.error("Form submission error:", error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <SEOMeta page="contact" />
      <div
        className={`min-h-screen pt-16 ${
          currentLang === "ar" ? "font-arabic" : "font-english"
        }`}
      >
        {/* Hero Section */}
        <section className="py-10 bg-gradient-to-br from-primary-50 to-secondary-50 dark:from-gray-900 dark:to-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className={`text-start max-w-4xl px-4`}>
              <h1
                className={`text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6 ${
                  isRTL ? "font-arabic" : "font-english"
                }`}
              >
                {t("contact.title")}
              </h1>
              <p
                className={`text-lg text-gray-600 dark:text-gray-400 leading-relaxed ${
                  isRTL ? "font-arabic" : "font-english"
                }`}
              >
                {t("contact.subtitle")}
              </p>
            </div>
          </div>
        </section>

        {/* Contact Form & Info */}
        <section className="py-10 bg-white dark:bg-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <div
                className={`bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-lg ${
                  isRTL ? "text-right" : "text-left"
                }`}
              >
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name */}
                  <div>
                    <label
                      className={`block text-sm font-semibold text-gray-900 dark:text-white mb-2 ${
                        isRTL ? "font-arabic" : "font-english"
                      }`}
                    >
                      {t("contact.form.name")} *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className={`
                        w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 
                        dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white
                        focus:ring-primary-500 focus:border-primary-500 dark:focus:ring-primary-400 dark:focus:border-primary-400 
                        transition-colors
                        ${isRTL ? "text-right" : "text-left"}
                      `}
                      placeholder={t("contact.form.name")}
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      className={`block text-sm font-semibold text-gray-900 dark:text-white mb-2 ${
                        isRTL ? "font-arabic" : "font-english"
                      }`}
                    >
                      {t("contact.form.email")} *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className={`
                        w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 
                        dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white
                        focus:ring-primary-500 focus:border-primary-500 dark:focus:ring-primary-400 dark:focus:border-primary-400 
                        transition-colors
                        ${isRTL ? "text-right" : "text-left"}
                      `}
                      placeholder={t("contact.form.email")}
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label
                      className={`block text-sm font-semibold text-gray-900 dark:text-white mb-2 ${
                        isRTL ? "font-arabic" : "font-english"
                      }`}
                    >
                      {t("contact.form.phone")}
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className={`
                        w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 
                        dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white
                        focus:ring-primary-500 focus:border-primary-500 dark:focus:ring-primary-400 dark:focus:border-primary-400 
                        transition-colors
                        ${isRTL ? "text-right" : "text-left"}
                      `}
                      placeholder={t("contact.form.phone")}
                    />
                  </div>

                  {/* Service */}
                  <div>
                    <label
                      className={`block text-sm font-semibold text-gray-900 dark:text-white mb-2 ${
                        isRTL ? "font-arabic" : "font-english"
                      }`}
                    >
                      {t("contact.form.service")}
                    </label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleInputChange}
                      className={`
                        w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 
                        dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white
                        focus:ring-primary-500 focus:border-primary-500 dark:focus:ring-primary-400 dark:focus:border-primary-400 
                        transition-colors
                        ${isRTL ? "text-right" : "text-left"}
                      `}
                    >
                      <option value="">
                        {t("contact.form.selectService")}
                      </option>
                      {services.map((service) => (
                        <option key={service} value={service}>
                          {t(`services.${service}.title`)}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      className={`block text-sm font-semibold text-gray-900 dark:text-white mb-2 ${
                        isRTL ? "font-arabic" : "font-english"
                      }`}
                    >
                      {t("contact.form.message")} *
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={5}
                      className={`
                        w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 
                        dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white
                        focus:ring-primary-500 focus:border-primary-500 dark:focus:ring-primary-400 dark:focus:border-primary-400 
                        transition-colors resize-none
                        ${isRTL ? "text-right" : "text-left"}
                      `}
                      placeholder={t("contact.form.message")}
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`
                      w-full flex items-center justify-center gap-3 px-6 py-4
                      bg-gradient-to-r from-primary-600 to-secondary-600 dark:from-primary-500 dark:to-secondary-500 
                      text-white font-semibold 
                      rounded-lg hover:from-primary-700 hover:to-secondary-700 
                      dark:hover:from-primary-600 dark:hover:to-secondary-600
                      disabled:opacity-50 disabled:cursor-not-allowed
                      transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl
                      ${isRTL ? "flex-row-reverse" : ""}
                    `}
                  >
                    <Send className="w-5 h-5" />
                    <span className={isRTL ? "font-arabic" : "font-english"}>
                      {isSubmitting
                        ? currentLang === "ar"
                          ? "جاري الإرسال..."
                          : "Sending..."
                        : t("contact.form.send")}
                    </span>
                  </button>

                  {/* Status Messages */}
                  {submitStatus === "success" && (
                    <div
                      className={`p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg text-green-800 dark:text-green-200 ${
                        isRTL
                          ? "text-right font-arabic"
                          : "text-left font-english"
                      }`}
                    >
                      {currentLang === "ar"
                        ? "لم يتم إرسال رسالتكم . تواصل معنا عبر واتساب !"
                        : "Your message not sent . You can contact us on WhatsApp!"}
                    </div>
                  )}

                  {submitStatus === "error" && (
                    <div
                      className={`p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg text-red-800 dark:text-red-200 ${
                        isRTL
                          ? "text-right font-arabic"
                          : "text-left font-english"
                      }`}
                    >
                      {currentLang === "ar"
                        ? "حدث خطأ في إرسال الرسالة. يرجى المحاولة مرة أخرى."
                        : "An error occurred while sending the message. Please try again."}
                    </div>
                  )}
                </form>
              </div>

              {/* Contact Info */}
              <div className="space-y-8">
                {/* Contact Cards */}
                {/* Email Card */}
                <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-lg">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Mail className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex flex-col gap-2">
                      <h3
                        className={`text-lg font-semibold text-gray-900 dark:text-white ${
                          isRTL ? "font-arabic" : "font-english"
                        }`}
                      >
                        {currentLang === "ar" ? "البريد الإلكتروني" : "Email"}
                      </h3>
                      {[t("contact.info.email"), t("contact.info.email1")].map(
                        (email, index) => (
                          <a
                            key={index}
                            href={`mailto:${email}`}
                            className={`text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 transition-colors ${
                              isRTL ? "font-arabic" : "font-english"
                            }`}
                          >
                            {email}
                          </a>
                        )
                      )}
                    </div>
                  </div>
                </div>

                {/* Phone Card */}
                <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-lg">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-secondary-500 to-primary-500 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Phone className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex flex-col gap-2">
                      <h3
                        className={`text-lg font-semibold text-gray-900 dark:text-white ${
                          isRTL ? "font-arabic" : "font-english"
                        }`}
                      >
                        {currentLang === "ar" ? "الهاتف" : "Phone"}
                      </h3>
                      {[t("contact.info.phone"), t("contact.info.phone1")].map(
                        (phone, index) => (
                          <a
                            key={index}
                            href={`tel:${phone}`}
                            className={`text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 transition-colors ${
                              isRTL ? "font-arabic" : "font-english"
                            }`}
                          >
                            {phone}
                          </a>
                        )
                      )}
                    </div>
                  </div>
                </div>

                {/* Location Card */}
                <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-lg">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3
                        className={`text-lg font-semibold text-gray-900 dark:text-white ${
                          isRTL ? "font-arabic" : "font-english"
                        }`}
                      >
                        {currentLang === "ar" ? "الموقع" : "Location"}
                      </h3>
                      <p
                        className={`text-gray-600 dark:text-gray-400 ${
                          isRTL ? "font-arabic" : "font-english"
                        }`}
                      >
                        {t("contact.info.address")}
                      </p>
                    </div>
                  </div>
                </div>

                {/* WhatsApp CTA */}
                <div
                  className={`bg-gradient-to-r from-green-500 to-green-600 dark:from-green-600 dark:to-green-700 rounded-2xl p-6 text-white`}
                >
                  <h3
                    className={`text-xl font-semibold mb-4 ${
                      isRTL ? "font-arabic" : "font-english"
                    }`}
                  >
                    {t("contact.whatsapp")}
                  </h3>
                  <p
                    className={`mb-4 opacity-90 ${
                      isRTL ? "font-arabic" : "font-english"
                    }`}
                  >
                    {currentLang === "ar"
                      ? "تحدث معنا مباشرة عبر واتساب للحصول على استشارة فورية"
                      : "Chat with us directly on WhatsApp for instant consultation"}
                  </p>
                  <a
                    href={`https://wa.me/${
                      import.meta.env.WHATSAPP_NUMBER || "+201060186098"
                    }?text=${encodeURIComponent(t("contact.whatsapp"))}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 px-6 py-3 bg-white/20 hover:bg-white/30 rounded-lg font-medium transition-colors ${
                      isRTL ? "flex-row-reverse font-arabic" : "font-english"
                    }`}
                  >
                    <span>
                      {currentLang === "ar" ? "ابدأ المحادثة" : "Start Chat"}
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <WhatsAppButton />
      </div>
    </>
  );
}
