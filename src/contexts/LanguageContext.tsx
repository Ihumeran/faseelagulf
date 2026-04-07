import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';

type Language = 'en' | 'ar';

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: string) => string;
  dir: 'ltr' | 'rtl';
  isArabic: boolean;
}

const translations: Record<string, Record<Language, string>> = {
  // Navigation
  'nav.home': { en: 'Home', ar: 'الرئيسية' },
  'nav.dates': { en: 'Dates', ar: 'التمور' },
  'nav.products': { en: 'Date Products', ar: 'منتجات التمور' },
  'nav.skincare': { en: 'Skincare', ar: 'العناية بالبشرة' },
  'nav.packaging': { en: 'Packaging', ar: 'التغليف' },
  'nav.signup': { en: 'Sign Up', ar: 'إنشاء حساب' },
  'nav.login': { en: 'Log In', ar: 'تسجيل الدخول' },

  // Hero
  'hero.headline1': { en: "Man's Own Brand", ar: 'علامتك التجارية' },
  'hero.headline2': { en: 'Empowered by Tradition,', ar: 'مستمدة من التراث،' },
  'hero.headline3': { en: 'Driven by the Future', ar: 'مدفوعة نحو المستقبل' },
  'hero.vision': { en: 'From the ancient date palms of Oman to your table — premium dates, innovative products, and sustainable packaging.', ar: 'من نخيل عُمان العريقة إلى مائدتك — تمور فاخرة، منتجات مبتكرة، وتغليف مستدام.' },
  'hero.explore': { en: 'Explore Products', ar: 'استكشف المنتجات' },
  'hero.farms': { en: 'Visit Our Farms', ar: 'زُر مزارعنا' },
  'hero.bio_badge': { en: 'Biodegradable Packaging — Made 100% from Date Seed Powder', ar: 'تغليف قابل للتحلل — مصنوع 100% من مسحوق بذور التمر' },

  // Language selector
  'lang.welcome': { en: 'Welcome to Faseela', ar: 'مرحباً بكم في فصيلة' },
  'lang.choose': { en: 'Choose Your Language', ar: 'اختر لغتك' },

  // Products
  'products.title': { en: 'Date Products', ar: 'منتجات التمور' },
  'products.starting_at': { en: 'Starting at', ar: 'يبدأ من' },
  'products.add_to_cart': { en: 'Add to Cart', ar: 'أضف للسلة' },
  'products.ingredients': { en: 'Ingredients', ar: 'المكونات' },
  'products.benefits': { en: 'Benefits', ar: 'الفوائد' },
  'products.select_quantity': { en: 'Select Quantity', ar: 'اختر الكمية' },
  'products.close': { en: 'Close', ar: 'إغلاق' },

  // Skincare
  'skincare.title': { en: 'Date Skincare & Beauty', ar: 'العناية بالبشرة والجمال من التمور' },

  // Packaging
  'packaging.title': { en: 'Biodegradable Packaging', ar: 'التغليف القابل للتحلل' },

  // Dates tab
  'dates.title': { en: 'Fresh Dates from Omani Farms', ar: 'تمور طازجة من المزارع العُمانية' },
  'dates.buy_from': { en: 'Buy from this Farm', ar: 'اشترِ من هذه المزرعة' },

  // Footer
  'footer.tagline': { en: 'Premium Omani Dates — From Farm to Table', ar: 'تمور عُمانية فاخرة — من المزرعة إلى المائدة' },
  'footer.rights': { en: '© 2026 Faseela. All rights reserved.', ar: '© 2026 فصيلة. جميع الحقوق محفوظة.' },

  // Tabs
  'tabs.dates': { en: 'Dates', ar: 'التمور' },
  'tabs.products': { en: 'Date Products', ar: 'منتجات التمور' },
  'tabs.skincare': { en: 'Skincare', ar: 'العناية' },
  'tabs.packaging': { en: 'Packaging', ar: 'التغليف' },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language | null>(null);

  const setLang = useCallback((l: Language) => {
    setLangState(l);
    document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = l;
  }, []);

  const t = useCallback((key: string) => {
    return translations[key]?.[lang || 'en'] || key;
  }, [lang]);

  const dir = lang === 'ar' ? 'rtl' : 'ltr';
  const isArabic = lang === 'ar';

  if (!lang) {
    return <LanguageSelector onSelect={setLang} />;
  }

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, dir, isArabic }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
};

// Language Selection Overlay
const LanguageSelector: React.FC<{ onSelect: (lang: Language) => void }> = ({ onSelect }) => {
  const [visible, setVisible] = useState(false);
  useEffect(() => { setVisible(true); }, []);

  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center bg-gradient-hero transition-opacity duration-700 ${visible ? 'opacity-100' : 'opacity-0'}`}>
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-gold/5"
            style={{
              width: Math.random() * 300 + 50,
              height: Math.random() * 300 + 50,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${4 + Math.random() * 4}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 3}s`,
            }}
          />
        ))}
      </div>
      <div className="relative text-center space-y-10 px-6">
        <div className="space-y-4 animate-fade-in-up">
          <h1 className="text-5xl md:text-7xl font-cinzel font-bold text-champagne tracking-wider">
            Faseela
          </h1>
          <p className="text-xl md:text-2xl text-champagne/70 font-tajawal">
            فصيلة
          </p>
        </div>
        <p className="text-lg text-champagne/60 animate-fade-in-up animate-delay-1 font-cormorant">
          Welcome to Faseela | مرحباً بكم في فصيلة
        </p>
        <p className="text-sm text-champagne/40 animate-fade-in-up animate-delay-2 font-cormorant tracking-widest uppercase">
          Choose Your Language | اختر لغتك
        </p>
        <div className="flex flex-col sm:flex-row gap-6 justify-center animate-fade-in-up animate-delay-3">
          <button
            onClick={() => onSelect('en')}
            className="group relative px-12 py-5 rounded-lg border border-gold/30 bg-forest-deep/50 backdrop-blur-md text-champagne font-cinzel text-lg tracking-wider hover:border-gold hover:shadow-gold transition-all duration-500"
          >
            <span className="relative z-10">🇬🇧 English</span>
            <div className="absolute inset-0 rounded-lg bg-gold/0 group-hover:bg-gold/10 transition-all duration-500" />
          </button>
          <button
            onClick={() => onSelect('ar')}
            className="group relative px-12 py-5 rounded-lg border border-gold/30 bg-forest-deep/50 backdrop-blur-md text-champagne font-tajawal text-lg tracking-wider hover:border-gold hover:shadow-gold transition-all duration-500"
          >
            <span className="relative z-10">🇴🇲 العربية</span>
            <div className="absolute inset-0 rounded-lg bg-gold/0 group-hover:bg-gold/10 transition-all duration-500" />
          </button>
        </div>
      </div>
    </div>
  );
};
