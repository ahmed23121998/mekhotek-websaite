export interface Language {
  code: 'ar' | 'en';
  name: string;
  dir: 'rtl' | 'ltr';
}

export interface Service {
  id: string;
  titleKey: string;
  descriptionKey: string;
  icon: string;
  features: string[];
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

export interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  canonical?: string;
  ogImage?: string;
  lang?: 'ar' | 'en';
}

export interface SQKConfig {
  url: string;
  key: string;
}