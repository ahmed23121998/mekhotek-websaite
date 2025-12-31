# Mekhotek - Bilingual Technical Solutions Website

A production-ready, bilingual (Arabic RTL + English LTR) React application built with Vite, TypeScript, and Tailwind CSS.

## 🚀 Features

### Core Features
- **Bilingual Support**: Arabic (RTL) as default, English (LTR) with proper language routing
- **Modern Tech Stack**: React 18, TypeScript, Vite, Tailwind CSS
- **SEO Optimized**: Meta tags, structured data, sitemap, robots.txt
- **Mobile-First Design**: Responsive layouts with smooth animations
- **Production Ready**: Type-safe, performance optimized, and well-structured

### Pages & Components
- **Pages**: Home, About, Services, Contact, 404
- **Services**: Sales Systems, Mobile & Web Apps, E-commerce, Landing Pages  
- **Components**: Header, Footer, Hero, ServiceCard, WhatsApp Button, Language Switcher

### Technical Features
- Language-specific routing (`/ar/*` and `/en/*`)
- Automatic language detection and redirection
- RTL/LTR layout support with proper text direction
- Form validation and submission handling
- Database integration template (Bolt Database)
- Contact form with WhatsApp integration

## 📦 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Header.tsx      # Navigation with language switcher
│   ├── Footer.tsx      # Site footer with links
│   ├── Hero.tsx        # Landing page hero section
│   ├── ServiceCard.tsx # Service display cards
│   ├── WhatsAppButton.tsx # Floating WhatsApp contact
│   ├── LanguageSwitcher.tsx # Language toggle component
│   └── SEOMeta.tsx     # SEO meta tags management
├── pages/              # Main application pages
│   ├── Home.tsx        # Landing page
│   ├── About.tsx       # Company information
│   ├── Services.tsx    # Services showcase
│   ├── Contact.tsx     # Contact form and info
│   └── NotFound.tsx    # 404 error page
├── locales/            # Translation files
│   ├── ar.json         # Arabic translations
│   └── en.json         # English translations
├── lib/                # Utility libraries
│   ├── i18n.ts         # Internationalization setup
│   └── bolt.ts         # Database client template
├── api/                # API integration templates
│   └── contact.ts      # Contact form handlers
├── hooks/              # Custom React hooks
│   └── useContactForm.ts # Contact form logic
├── types/              # TypeScript type definitions
│   └── index.ts        # Shared types
└── App.tsx             # Main application component
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js 18+ and npm/yarn
- Modern browser with ES2020+ support

### Quick Start

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Environment Setup**
   ```bash
   cp .env.example .env
   ```
   Update the environment variables:
   ```env
   VITE_BOLT_URL=your-bolt-database-url
   VITE_BOLT_KEY=your-bolt-api-key  
   CONTACT_EMAIL=info@mekhotek.com
   WHATSAPP_NUMBER=+966501234567
   VITE_SITE_URL=https://mekhotek.com
   VITE_DEFAULT_LANGUAGE=ar
   ```

3. **Start Development Server**
   ```bash
   npm run dev
   ```

4. **Build for Production**
   ```bash
   npm run build
   ```

## 🌐 Language Support

### Routing Structure
- **Root** (`/`) → Redirects to `/ar` (Arabic default)
- **Arabic** (`/ar/*`) → RTL layout, Arabic content
- **English** (`/en/*`) → LTR layout, English content

### Adding New Languages
1. Create translation file in `src/locales/[lang].json`
2. Update `src/lib/i18n.ts` to include new language
3. Add language option to `LanguageSwitcher.tsx`
4. Update routing in `App.tsx`

## 📱 Services

### Available Services
1. **Sales Systems** - CRM and sales management solutions
2. **Mobile & Web Apps** - iOS, Android, and web applications  
3. **E-commerce Stores** - Online shopping platforms
4. **Landing Pages** - Marketing and conversion-optimized pages

### Adding New Services
1. Add service details to translation files
2. Create service icon (using Lucide React)
3. Update services array in relevant components
4. Add service-specific pages if needed

## 🎨 Styling & Design

### Color Palette
- **Primary**: Blue shades (`primary-50` to `primary-950`)
- **Secondary**: Green shades (`secondary-50` to `secondary-950`)
- **Neutral**: Gray tones for text and backgrounds

### Typography
- **Arabic**: Noto Sans Arabic, Cairo fonts
- **English**: Inter, system fonts
- **Responsive**: Mobile-first approach with proper scaling

### Animations
- Fade-in effects for page loads
- Slide-up animations for content sections
- Hover states with smooth transitions
- Floating animations for accent elements

## 📧 Contact Integration

### Contact Form Features
- Client-side validation with real-time feedback
- Multi-language error messages
- Service selection dropdown
- Phone number formatting
- Email format validation

### WhatsApp Integration
- Floating action button
- Pre-filled messages based on context
- Phone number from environment variables
- Multi-language support

## 🔧 Database Integration

### Bolt Database Template
The project includes a template for Bolt Database integration:

```typescript
// src/lib/bolt.ts - Update with your credentials
const boltDB = new BoltDatabase();
await boltDB.submitContact(formData);
```

### Contact Form Submission
Forms are processed through:
1. Client-side validation
2. API submission (`src/api/contact.ts`)
3. Database storage (Bolt Database)
4. Email notifications (TODO)

## 📈 SEO Optimization

### Features Implemented
- **Meta Tags**: Dynamic titles, descriptions, OG tags
- **Structured Data**: JSON-LD for business information
- **Sitemap**: XML sitemap with hreflang annotations
- **Robots.txt**: Search engine crawler instructions
- **Language Tags**: Proper hreflang implementation

### SEO Best Practices
- Mobile-first responsive design
- Fast loading times with Vite optimization
- Semantic HTML structure
- Alt text for images
- Proper heading hierarchy

## 🚀 Deployment

### Build Process
```bash
# Type checking
npm run typecheck

# Linting
npm run lint

# Production build
npm run build

# Preview build locally
npm run preview
```

### Deployment Checklist
- [ ] Update environment variables for production
- [ ] Update sitemap.xml with production URLs
- [ ] Configure domain and SSL certificate
- [ ] Set up CDN for static assets
- [ ] Configure database connection
- [ ] Test all language routes
- [ ] Verify contact form submission
- [ ] Test WhatsApp integration

### Recommended Platforms
- **Vercel**: Automatic deployments with great TypeScript support
- **Netlify**: Easy setup with form handling
- **AWS Amplify**: Full-stack hosting with backend integration
- **DigitalOcean**: VPS hosting for more control

## 🔍 Testing & Quality

### Code Quality
- TypeScript strict mode enabled
- ESLint with React and TypeScript rules
- Proper error boundaries and fallbacks
- Responsive design testing

### Performance Optimization
- Vite for fast builds and HMR
- Tree shaking for minimal bundle size
- Lazy loading for route-based code splitting
- Optimized images and assets

## 📝 Customization

### Branding Updates
1. **Logo**: Replace icon in `Header.tsx` component
2. **Colors**: Update `tailwind.config.js` color palette
3. **Typography**: Modify font families in Tailwind config
4. **Content**: Update translation files with your content

### Adding New Pages
1. Create page component in `src/pages/`
2. Add routes to `App.tsx`
3. Update navigation in `Header.tsx`
4. Add translations to locale files
5. Update sitemap.xml

## 🤝 Contributing

### Development Guidelines
- Follow TypeScript strict mode
- Use meaningful component names
- Add proper TypeScript types
- Include comments for complex logic
- Test in both Arabic and English

### Code Style
- Use functional components with hooks
- Implement proper error handling
- Follow React best practices
- Use semantic HTML elements

## 📄 License

This project is proprietary to Mekhotek. All rights reserved.

## 🆘 Support

For technical support or questions about implementation:
- Email: info@mekhotek.com
- WhatsApp: +966 50 123 4567

---

**Mekhotek** - Your Technical Partner for Innovative Digital Solutions