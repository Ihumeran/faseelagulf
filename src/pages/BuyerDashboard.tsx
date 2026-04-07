import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useNavigate } from 'react-router-dom';
import { products } from '@/data/products';
import ProductCard from '@/components/ProductCard';
import FarmMap from '@/components/FarmMap';
import { ArrowLeft, Globe } from 'lucide-react';
import faseelaLogo from '@/assets/faseela-logo.jpg';

const tabs = [
  { key: 'dates', labelKey: 'tabs.dates' },
  { key: 'food', labelKey: 'tabs.products' },
  { key: 'skincare', labelKey: 'tabs.skincare' },
  { key: 'packaging', labelKey: 'tabs.packaging' },
] as const;

const BuyerDashboard = () => {
  const { t, lang, setLang, isArabic } = useLanguage();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<string>('dates');

  const filtered = products.filter(p => p.category === activeTab);

  const sectionTitle: Record<string, string> = {
    dates: 'dates.title',
    food: 'products.title',
    skincare: 'skincare.title',
    packaging: 'packaging.title',
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Top bar */}
      <nav className="sticky top-0 z-40 bg-forest-deep/80 backdrop-blur-lg border-b border-gold/10">
        <div className="container mx-auto flex items-center justify-between py-3 px-4">
          <div className="flex items-center gap-4">
            <button onClick={() => navigate('/')} className="text-champagne/40 hover:text-champagne transition-colors">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <img src={faseelaLogo} alt="Faseela" className="w-9 h-9 rounded-full object-cover" />
            <h2 className="text-xl font-cinzel font-bold text-champagne tracking-widest">
              {isArabic ? 'فصيلة' : 'Faseela'}
            </h2>
          </div>
          <button
            onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
            className="flex items-center gap-1.5 text-gold/70 hover:text-gold transition-colors text-sm"
          >
            <Globe className="w-4 h-4" />
            {lang === 'en' ? 'العربية' : 'English'}
          </button>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8">
        {/* Tabs */}
        <div className="flex justify-center gap-2 mb-8 flex-wrap">
          {tabs.map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-5 py-2.5 rounded-full text-sm font-cinzel tracking-wider transition-all duration-300 ${
                activeTab === tab.key
                  ? 'bg-gold text-accent-foreground shadow-gold'
                  : 'border border-gold/20 text-champagne/60 hover:border-gold/40 hover:text-champagne'
              }`}
            >
              {t(tab.labelKey)}
            </button>
          ))}
        </div>

        {/* Dates tab */}
        {activeTab === 'dates' && <FarmMap />}

        {/* Product tabs */}
        {activeTab !== 'dates' && (
          <>
            <h2 className="text-3xl md:text-4xl font-cinzel font-bold text-center text-champagne mb-12">
              {t(sectionTitle[activeTab])}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filtered.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default BuyerDashboard;
