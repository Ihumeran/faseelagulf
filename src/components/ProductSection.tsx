import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { products } from '@/data/products';
import ProductCard from './ProductCard';

const tabs = [
  { key: 'food', labelKey: 'tabs.products' },
  { key: 'skincare', labelKey: 'tabs.skincare' },
  { key: 'packaging', labelKey: 'tabs.packaging' },
] as const;

const ProductSection = () => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<string>('food');

  const filtered = products.filter(p => p.category === activeTab);

  const sectionTitle: Record<string, string> = {
    food: 'products.title',
    skincare: 'skincare.title',
    packaging: 'packaging.title',
  };

  return (
    <section id="products" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Tabs */}
        <div className="flex justify-center gap-2 mb-12 flex-wrap">
          {tabs.map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-6 py-3 rounded-full text-sm font-cinzel tracking-wider transition-all duration-300 ${
                activeTab === tab.key
                  ? 'bg-gold text-accent-foreground shadow-gold'
                  : 'border border-gold/20 text-champagne/60 hover:border-gold/40 hover:text-champagne'
              }`}
            >
              {t(tab.labelKey)}
            </button>
          ))}
        </div>

        {/* Section title */}
        <h2 className="text-3xl md:text-4xl font-cinzel font-bold text-center text-champagne mb-12">
          {t(sectionTitle[activeTab])}
        </h2>

        {/* Product grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductSection;
