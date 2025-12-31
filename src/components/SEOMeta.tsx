import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { SEOProps } from '../types';

interface SEOMetaProps extends SEOProps {
  page?: 'home' | 'about' | 'team' | 'services' | 'contact';
}

export default function SEOMeta({ 
  title, 
  description, 
  keywords, 
  canonical, 
  ogImage,
  lang = 'ar',
  page = 'home'
}: SEOMetaProps) {
  const { t } = useTranslation();
  
  // Get default SEO content from translations if not provided
  const seoTitle = title || t(`seo.${page}.title`);
  const seoDescription = description || t(`seo.${page}.description`);
  const siteUrl = import.meta.env.VITE_SITE_URL || 'https://mekhotek.store';
  const defaultImage = `${siteUrl}/og-image-${lang}.jpg`;

  useEffect(() => {
    // Set document title
    document.title = seoTitle;
    
    // Set language attribute (direction is managed centrally via useDirection hook)
    document.documentElement.lang = lang;

    // Helper function to update meta tags
    const updateMeta = (name: string, content: string, property = false) => {
      const selector = property ? `meta[property="${name}"]` : `meta[name="${name}"]`;
      let meta = document.querySelector(selector) as HTMLMetaElement;
      
      if (!meta) {
        meta = document.createElement('meta');
        if (property) {
          meta.setAttribute('property', name);
        } else {
          meta.setAttribute('name', name);
        }
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', content);
    };

    // Update meta tags
    updateMeta('description', seoDescription);
    if (keywords) updateMeta('keywords', keywords);
    
    // Open Graph tags
    updateMeta('og:title', seoTitle, true);
    updateMeta('og:description', seoDescription, true);
    updateMeta('og:type', 'website', true);
    updateMeta('og:url', canonical || window.location.href, true);
    updateMeta('og:image', ogImage || defaultImage, true);
    updateMeta('og:locale', lang === 'ar' ? 'ar_SA' : 'en_US', true);
    updateMeta('og:site_name', 'مكوتك - Mekhotek', true);

    // Twitter Card tags
    updateMeta('twitter:card', 'summary_large_image');
    updateMeta('twitter:title', seoTitle);
    updateMeta('twitter:description', seoDescription);
    updateMeta('twitter:image', ogImage || defaultImage);

    // Additional SEO tags
    updateMeta('robots', 'index, follow');
    updateMeta('author', 'Mekhotek');
    updateMeta('viewport', 'width=device-width, initial-scale=1.0');
    updateMeta('theme-color', '#2563eb');
    updateMeta('msapplication-TileColor', '#2563eb');

    // Canonical link
    let canonicalLink = document.querySelector('link[rel="canonical"]') as HTMLLinkElement;
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.rel = 'canonical';
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.href = canonical || window.location.href;

    // Schema.org structured data
    const schemaData = {
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": lang === 'ar' ? 'ميخوتك' : 'Mekhotek',
      "description": seoDescription,
      "url": siteUrl,
      "logo": `${siteUrl}/logo.png`,
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": "+201060186098",
        "contactType": "customer service",
        "availableLanguage": ["Arabic", "English"]
      },
      "address": {
        "@type": "PostalAddress",
        "addressCountry": "EG",
        "addressLocality": lang === 'ar' ? 'الجيزة' : 'Giza'
      },
      "sameAs": [
        // Add social media URLs when available
      ],
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": lang === 'ar' ? 'خدماتنا' : 'Our Services',
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": t('services.salesSystems.title'),
              "description": t('services.salesSystems.description')
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": t('services.mobileWeb.title'),
              "description": t('services.mobileWeb.description')
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": t('services.ecommerce.title'),
              "description": t('services.ecommerce.description')
            }
          }
        ]
      }
    };

    // Update or create schema script
    let schemaScript = document.querySelector('script[type="application/ld+json"]');
    if (!schemaScript) {
      schemaScript = document.createElement('script');
      schemaScript.type = 'application/ld+json';
      document.head.appendChild(schemaScript);
    }
    schemaScript.textContent = JSON.stringify(schemaData);

  }, [seoTitle, seoDescription, keywords, canonical, ogImage, lang]);

  return null;
}