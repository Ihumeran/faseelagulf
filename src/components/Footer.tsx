import { useLanguage } from '@/contexts/LanguageContext';

const Footer = () => {
  const { t, isArabic } = useLanguage();

  return (
    <footer className="bg-forest-deep border-t border-gold/10 py-12">
      <div className="container mx-auto px-4 text-center space-y-4">
        <h3 className="text-3xl font-cinzel font-bold text-champagne tracking-widest">
          {isArabic ? 'فصيلة' : 'Faseela'}
        </h3>
        <p className="text-sm text-champagne/40 font-cormorant">{t('footer.tagline')}</p>
        <div className="flex justify-center gap-6 text-champagne/30">
          <span className="hover:text-gold transition-colors cursor-pointer text-lg">𝕏</span>
          <span className="hover:text-gold transition-colors cursor-pointer text-lg">IG</span>
          <span className="hover:text-gold transition-colors cursor-pointer text-lg">FB</span>
        </div>
        <p className="text-xs text-champagne/20">{t('footer.rights')}</p>
      </div>
    </footer>
  );
};

export default Footer;
