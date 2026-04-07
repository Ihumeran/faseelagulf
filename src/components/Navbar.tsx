import { useLanguage } from '@/contexts/LanguageContext';
import { useState } from 'react';
import { Menu, X, Globe } from 'lucide-react';

const Navbar = () => {
  const { t, lang, setLang, isArabic } = useLanguage();
  const [open, setOpen] = useState(false);

  const navItems = ['nav.home', 'nav.products', 'nav.skincare', 'nav.packaging'];

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: 'smooth' });
    setOpen(false);
  };

  const sectionMap: Record<string, string> = {
    'nav.home': 'hero',
    'nav.products': 'products',
    'nav.skincare': 'skincare',
    'nav.packaging': 'packaging',
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-forest-deep/80 backdrop-blur-lg border-b border-gold/10">
      <div className="container mx-auto flex items-center justify-between py-3 px-4">
        <h2 className="text-2xl font-cinzel font-bold text-champagne tracking-widest cursor-pointer" onClick={() => scrollTo('hero')}>
          {isArabic ? 'فصيلة' : 'Faseela'}
        </h2>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map(key => (
            <button
              key={key}
              onClick={() => scrollTo(sectionMap[key])}
              className="text-champagne/70 hover:text-gold transition-colors text-sm tracking-wider uppercase font-cormorant"
            >
              {t(key)}
            </button>
          ))}
          <button
            onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
            className="flex items-center gap-1.5 text-gold/70 hover:text-gold transition-colors text-sm"
          >
            <Globe className="w-4 h-4" />
            {lang === 'en' ? 'العربية' : 'English'}
          </button>
        </div>

        {/* Mobile menu toggle */}
        <button className="md:hidden text-champagne" onClick={() => setOpen(!open)}>
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-forest-deep/95 backdrop-blur-lg border-t border-gold/10 px-6 py-4 space-y-3">
          {navItems.map(key => (
            <button
              key={key}
              onClick={() => scrollTo(sectionMap[key])}
              className="block w-full text-start text-champagne/70 hover:text-gold transition-colors py-2 tracking-wider uppercase font-cormorant"
            >
              {t(key)}
            </button>
          ))}
          <button
            onClick={() => { setLang(lang === 'en' ? 'ar' : 'en'); setOpen(false); }}
            className="flex items-center gap-1.5 text-gold/70 hover:text-gold transition-colors py-2"
          >
            <Globe className="w-4 h-4" />
            {lang === 'en' ? 'العربية' : 'English'}
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
