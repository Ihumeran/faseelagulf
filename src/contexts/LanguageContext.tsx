import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import faseelaLogo from '@/assets/faseela-logo.jpg';
import { LANGUAGE_KEY, savedLanguage } from '@/lib/authReturn';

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
  'nav.back': { en: 'Back', ar: 'رجوع' },
  'nav.next': { en: 'Next', ar: 'التالي' },

  // Hero
  'hero.headline1': { en: "Oman's Own Brand", ar: 'علامة عُمان التجارية' },
  'hero.headline2': { en: 'Empowered by Tradition,', ar: 'مستمدة من التراث،' },
  'hero.headline3': { en: 'Driven by the Future', ar: 'مدفوعة نحو المستقبل' },
  'hero.vision': { en: 'From the ancient date palms of Oman to your table — premium dates, innovative products, and sustainable packaging.', ar: 'من نخيل عُمان العريقة إلى مائدتك — تمور فاخرة، منتجات مبتكرة، وتغليف مستدام.' },
  'hero.vision_title': { en: 'Our Vision', ar: 'رؤيتنا' },
  'hero.vision_text': { en: 'At Faseela, we envision a future where every Omani date tells a story — of heritage, sustainability, and innovation. We are on a mission to transform the date industry by connecting local farmers directly to global consumers, championing zero-waste biodegradable packaging made from date seeds, and crafting world-class food, skincare, and lifestyle products from nature\'s most perfect fruit.', ar: 'في فصيلة، نتصور مستقبلاً تروي فيه كل تمرة عُمانية قصة — عن التراث والاستدامة والابتكار. نحن في مهمة لتحويل صناعة التمور من خلال ربط المزارعين المحليين مباشرة بالمستهلكين العالميين، ودعم التغليف القابل للتحلل الخالي من النفايات المصنوع من بذور التمر، وصنع منتجات غذائية وعناية بالبشرة وأسلوب حياة عالمية من أكمل ثمار الطبيعة.' },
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
  'dates.map_of_oman': { en: 'Map of Oman', ar: 'خريطة عُمان' },
  'dates.available_types': { en: 'Available Date Types', ar: 'أنواع التمور المتوفرة' },
  'dates.choose_flavour': { en: 'Choose Flavour', ar: 'اختر النكهة' },
  'dates.choose_packaging': { en: 'Choose Packaging', ar: 'اختر التغليف' },
  'dates.enter_weight': { en: 'Enter Weight', ar: 'أدخل الوزن' },
  'dates.weight_kg': { en: 'Weight in kg', ar: 'الوزن بالكيلوغرام' },
  'dates.price_per_kg': { en: 'Price per kg', ar: 'السعر لكل كيلوغرام' },
  'dates.estimated_total': { en: 'Estimated Total', ar: 'المجموع التقديري' },
  'dates.step': { en: 'Step', ar: 'الخطوة' },

  // Auth
  'auth.choose_role': { en: 'How would you like to join Faseela?', ar: 'كيف تريد الانضمام إلى فصيلة؟' },
  'auth.buyer': { en: 'I am a Buyer', ar: 'أنا مشترٍ' },
  'auth.buyer_desc': { en: 'I want to purchase dates and date products', ar: 'أريد شراء التمور ومنتجاتها' },
  'auth.seller': { en: 'I am a Seller', ar: 'أنا بائع' },
  'auth.seller_desc': { en: 'I am a farmer who wants to sell my dates', ar: 'أنا مزارع أريد بيع تموري' },
  'auth.buyer_signup': { en: 'Buyer Registration', ar: 'تسجيل المشتري' },
  'auth.seller_signup': { en: 'Seller Registration', ar: 'تسجيل البائع' },
  'auth.welcome_back': { en: 'Welcome Back', ar: 'مرحباً بعودتك' },
  'auth.full_name': { en: 'Full Name', ar: 'الاسم الكامل' },
  'auth.email': { en: 'Email Address', ar: 'البريد الإلكتروني' },
  'auth.phone': { en: 'Phone Number', ar: 'رقم الهاتف' },
  'auth.password': { en: 'Password', ar: 'كلمة المرور' },
  'auth.select_farm': { en: 'Select Your Farm', ar: 'اختر مزرعتك' },
  'auth.choose_farm': { en: 'Choose a farm...', ar: 'اختر مزرعة...' },
  'auth.add_new_farm': { en: '+ Add New Farm', ar: '+ إضافة مزرعة جديدة' },
  'auth.have_account': { en: 'Already have an account?', ar: 'لديك حساب بالفعل؟' },
  'auth.no_account': { en: "Don't have an account?", ar: 'ليس لديك حساب؟' },

  // Payment
  'payment.title': { en: 'Payment', ar: 'الدفع' },
  'payment.method': { en: 'Payment Method', ar: 'طريقة الدفع' },
  'payment.card': { en: 'Credit / Debit Card', ar: 'بطاقة ائتمان / خصم' },
  'payment.mobile': { en: 'Mobile Number Payment (OmanNet)', ar: 'الدفع برقم الهاتف (عُمانتل)' },
  'payment.pay_now': { en: 'Pay Now', ar: 'ادفع الآن' },

  // Footer
  'footer.tagline': { en: 'Premium Omani Dates — From Farm to Table', ar: 'تمور عُمانية فاخرة — من المزرعة إلى المائدة' },
  'footer.rights': { en: '© 2026 Faseela. All rights reserved.', ar: '© 2026 فصيلة. جميع الحقوق محفوظة.' },

  // Tabs
  'tabs.dates': { en: 'Dates', ar: 'التمور' },
  'tabs.products': { en: 'Date Products', ar: 'منتجات التمور' },
  'tabs.skincare': { en: 'Skincare', ar: 'العناية' },
  'tabs.packaging': { en: 'Packaging', ar: 'التغليف' },

  // CTA
  'cta.title': { en: 'Ready to Taste Tradition?', ar: 'مستعد لتذوق التراث؟' },
  'cta.subtitle': { en: 'Join Faseela today and experience the finest Omani dates delivered to your doorstep.', ar: 'انضم إلى فصيلة اليوم واستمتع بأجود التمور العُمانية حتى باب منزلك.' },
  'cta.join': { en: 'Join Faseela', ar: 'انضم إلى فصيلة' },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language | null>(() => {
    try { return savedLanguage(localStorage.getItem(LANGUAGE_KEY)); } catch { return null; }
  });

  const setLang = useCallback((l: Language) => {
    setLangState(l);
    try { localStorage.setItem(LANGUAGE_KEY, l); } catch { /* Storage may be blocked. */ }
  }, []);

  useEffect(() => {
    if (!lang) return;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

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
          <img src={faseelaLogo} alt="Faseela" className="w-24 h-24 rounded-full object-cover mx-auto shadow-gold" />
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
