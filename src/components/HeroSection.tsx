import { useLanguage } from '@/contexts/LanguageContext';
import { ChevronDown } from 'lucide-react';

const HeroSection = () => {
  const { t } = useLanguage();

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center bg-gradient-hero overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-gold/5 blur-3xl animate-float" />
        <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-date-brown/10 blur-3xl animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-gold/5" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full border border-gold/3" />
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto space-y-8">
        {/* Main heading */}
        <div className="space-y-3">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-cinzel font-bold text-champagne tracking-wider opacity-0 animate-fade-in-up">
            {t('hero.headline1')}
          </h1>
          <p className="text-2xl md:text-3xl lg:text-4xl font-cormorant text-gold opacity-0 animate-fade-in-up animate-delay-1">
            {t('hero.headline2')}
          </p>
          <p className="text-2xl md:text-3xl lg:text-4xl font-cormorant text-gold-light opacity-0 animate-fade-in-up animate-delay-2">
            {t('hero.headline3')}
          </p>
        </div>

        {/* Vision */}
        <p className="text-lg md:text-xl text-champagne/60 font-cormorant max-w-2xl mx-auto leading-relaxed opacity-0 animate-fade-in-up animate-delay-3">
          {t('hero.vision')}
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center opacity-0 animate-fade-in-up animate-delay-4">
          <button
            onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-4 rounded-lg bg-gold text-accent-foreground font-cinzel tracking-wider text-sm hover:bg-gold-light transition-all duration-300 shadow-gold"
          >
            {t('hero.explore')}
          </button>
          <button className="px-8 py-4 rounded-lg border border-gold/30 text-champagne font-cinzel tracking-wider text-sm hover:border-gold hover:bg-gold/10 transition-all duration-300">
            {t('hero.farms')}
          </button>
        </div>

        {/* Bio badge */}
        <div className="inline-block mt-8 px-6 py-3 rounded-full border border-gold/20 bg-forest-deep/50 backdrop-blur-sm shimmer">
          <p className="text-xs md:text-sm text-gold/80 tracking-wider">
            🌿 {t('hero.bio_badge')}
          </p>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gold/40 hover:text-gold transition-colors animate-bounce"
      >
        <ChevronDown className="w-8 h-8" />
      </button>
    </section>
  );
};

export default HeroSection;
