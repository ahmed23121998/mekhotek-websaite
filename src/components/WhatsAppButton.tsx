import { useTranslation } from 'react-i18next';
import { MessageCircle } from 'lucide-react';

interface WhatsAppButtonProps {
  phone?: string;
  message?: string;
  className?: string;
}

export default function WhatsAppButton({ 
  phone, 
  message,
  className = "fixed bottom-6 right-6 z-50"
}: WhatsAppButtonProps) {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language;
  const isRTL = currentLang === 'ar';
  
  const whatsappNumber = phone || import.meta.env.WHATSAPP_NUMBER || "+201060186098";
  const defaultMessage = message || t('contact.whatsapp');
  
  const handleClick = () => {
    const encodedMessage = encodeURIComponent(defaultMessage);
    const whatsappUrl = `https://wa.me/${whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <button
      onClick={handleClick}
      className={`
        group bg-green-500 hover:bg-green-600 text-white p-4 rounded-full
        shadow-lg hover:shadow-2xl transform hover:scale-110 transition-all duration-300
        animate-float ${isRTL ? 'left-6 right-auto' : ''} ${className}
      `}
      aria-label={t('contact.whatsapp')}
      title={t('contact.whatsapp')}
    >
      <MessageCircle className="w-6 h-6" />
      
      {/* Pulse Animation */}
      <div className="absolute inset-0 rounded-full bg-green-400 opacity-75 group-hover:animate-ping"></div>
    </button>
  );
}