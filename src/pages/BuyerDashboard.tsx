import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useNavigate } from 'react-router-dom';
import { products } from '@/data/products';
import ProductCard from '@/components/ProductCard';
import FarmMap from '@/components/FarmMap';
import { ArrowLeft, Globe } from 'lucide-react';
import faseelaLogo from '@/assets/faseela-logo.jpg';
import Navbar from '@/components/Navbar';
import { Button } from '@/components/ui/button';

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
      <Navbar />

      <div className="container mx-auto px-4 pt-32 pb-8">
        {/* Tabs */}
        <div className="flex justify-center gap-2 mb-8 flex-wrap">
          {tabs.map(tab => (
            <Button variant="ghost"
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-5 py-2.5 rounded-full text-sm font-cinzel tracking-wider transition-all duration-300 ${
                activeTab === tab.key
                  ? 'bg-gold text-accent-foreground shadow-gold'
                  : 'border border-gold/20 text-champagne/60 hover:border-gold/40 hover:text-champagne'
              }`}
            >
              {t(tab.labelKey)}
            </Button>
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
