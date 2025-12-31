import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useParams, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Team from './pages/Team';
import Services from './pages/Services';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';
import './lib/i18n';
import { ThemeProvider } from './contexts/ThemeContext';
import CookieConsent from './components/CookieConsent';
import GoogleAnalytics from './components/GoogleAnalytics';
import ScrollToTop from './components/ScrollToTop';
import { useDirection } from './hooks/useDirection';


// Language Layout Component
function LanguageLayout({ children }: { children: React.ReactNode }) {
  const { lang } = useParams<{ lang: string }>();
  const { i18n } = useTranslation();
  const navigate = useNavigate();
  
  // Use direction hook to ensure direction is always in sync
  useDirection();

  useEffect(() => {
    // Validate language parameter
    if (lang && !['ar', 'en'].includes(lang)) {
      navigate('/ar', { replace: true });
      return;
    }

    // Set language (direction will be updated automatically via useDirection hook and i18n listener)
    const currentLang = lang || 'ar';
    i18n.changeLanguage(currentLang);
  }, [lang, i18n, navigate]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  );
}

// Root redirect component
function RootRedirect() {
  const { i18n } = useTranslation();
  
  // Use direction hook to ensure direction is set on initial load
  useDirection();
  
  useEffect(() => {
    // Detect user's preferred language
    const savedLang = localStorage.getItem('i18nextLng');
    const browserLang = navigator.language.startsWith('ar') ? 'ar' : 'en';
    const defaultLang = savedLang && ['ar', 'en'].includes(savedLang) ? savedLang : 'ar';
    
    // Set language before redirect to ensure direction is correct
    i18n.changeLanguage(defaultLang);
    
    // Redirect to appropriate language
    window.location.replace(`/${defaultLang}`);
  }, [i18n]);

  return <div className="min-h-screen bg-gray-100 flex items-center justify-center">
    <div className="text-center">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 mx-auto"></div>
      <p className="mt-2 text-gray-600">Loading...</p>
    </div>
  </div>;
}

function App() {
  const GA_TRACKING_ID = import.meta.env.VITE_GA_TRACKING_ID;

  return (
    <ThemeProvider>
      <GoogleAnalytics />
      <Router>
        <ScrollToTop />
        {GA_TRACKING_ID && <GoogleAnalytics trackingId={GA_TRACKING_ID} />}
        <Routes>
          {/* Root redirect */}
          <Route path="/" element={<RootRedirect />} />
          
          {/* Language-specific routes */}
          <Route path="/:lang" element={<LanguageLayout><Home /></LanguageLayout>} />
          <Route path="/:lang/team" element={<LanguageLayout><Team /></LanguageLayout>} />
          <Route path="/:lang/services" element={<LanguageLayout><Services /></LanguageLayout>} />
          <Route path="/:lang/contact" element={<LanguageLayout><Contact /></LanguageLayout>} />
          
          {/* Legacy redirects (in case someone bookmarked old URLs) */}
          <Route path="/home" element={<Navigate to="/ar" replace />} />
          <Route path="/team" element={<Navigate to="/ar/team" replace />} />
          <Route path="/services" element={<Navigate to="/ar/services" replace />} />
          <Route path="/contact" element={<Navigate to="/ar/contact" replace />} />
          
          {/* 404 for any other routes */}
          <Route path="*" element={<LanguageLayout><NotFound /></LanguageLayout>} />
        </Routes>
      
      </Router>
     
    </ThemeProvider>
  );
}

export default App;