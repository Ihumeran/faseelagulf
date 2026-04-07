import { useLanguage } from '@/contexts/LanguageContext';
import { useNavigate } from 'react-router-dom';
import faseelaLogo from '@/assets/faseela-logo.jpg';

const Footer = () => {
  const { t, isArabic } = useLanguage();
  const navigate = useNavigate();

  return (
    <>
      {/* CTA Section */}
      <section className="py-24 bg-gradient-hero relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-10 right-20 w-60 h-60 rounded-full bg-gold/5 blur-3xl animate-float" />
          <div className="absolute bottom-10 left-20 w-80 h-80 rounded-full bg-date-brown/10 blur-3xl animate-float" style={{ animationDelay: '1.5s' }} />
        </div>
        <div className="relative z-10 container mx-auto px-4 text-center space-y-6">
          <h2 className="text-3xl md:text-5xl font-cinzel font-bold text-champagne">{t('cta.title')}</h2>
          <p className="text-lg text-champagne/50 font-cormorant max-w-xl mx-auto">{t('cta.subtitle')}</p>
          <button
            onClick={() => navigate('/auth')}
            className="px-10 py-4 rounded-lg bg-gold text-accent-foreground font-cinzel tracking-wider text-sm hover:bg-gold-light transition-all shadow-gold"
          >
            {t('cta.join')}
          </button>
        </div>
      </section>

      <footer className="bg-forest-deep border-t border-gold/10 py-12">
        <div className="container mx-auto px-4 text-center space-y-4">
        <div className="flex flex-col items-center gap-3">
          <img src={faseelaLogo} alt="Faseela" className="w-16 h-16 rounded-full object-cover" />
          <h3 className="text-3xl font-cinzel font-bold text-champagne tracking-widest">
            {isArabic ? 'فصيلة' : 'Faseela'}
          </h3>
        </div>
          <p className="text-sm text-champagne/40 font-cormorant">{t('footer.tagline')}</p>
          <div className="flex justify-center gap-6 text-champagne/30">
            <span className="hover:text-gold transition-colors cursor-pointer text-lg">𝕏</span>
            <span className="hover:text-gold transition-colors cursor-pointer text-lg">IG</span>
            <span className="hover:text-gold transition-colors cursor-pointer text-lg">FB</span>
          </div>
          <p className="text-xs text-champagne/20">{t('footer.rights')}</p>
        </div>
      </footer>
    </>
  );
};

export default Footer;
