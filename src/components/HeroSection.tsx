import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useNavigate } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import FunFactsPopup from './FunFactsPopup';

const HeroSection = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [showFunFacts, setShowFunFacts] = useState(false);

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center bg-gradient-hero overflow-hidden">
      {/* Video background */}
      <div className="absolute inset-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        >
          <source src="https://videos.pexels.com/video-files/5765826/5765826-hd_1920_1080_30fps.mp4" type="video/mp4" />
          <source src="https://videos.pexels.com/video-files/3571264/3571264-uhd_2560_1440_30fps.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-forest-deep/90 via-forest-deep/70 to-forest-deep/90 z-10" />
        <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-gold/5 blur-3xl animate-float z-0" />
        <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-date-brown/10 blur-3xl animate-float z-0" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-gold/5 z-0" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full border border-gold/[0.03] z-0" />
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto space-y-6">
        {/* 3D Date & Paper Bag */}
        <div
          onClick={() => setShowFunFacts(true)}
          className="mx-auto w-24 h-24 rounded-full bg-gradient-to-br from-date-brown to-date-brown-light shadow-lg flex items-center justify-center animate-float cursor-pointer hover:scale-110 transition-transform"
        >
          <span className="text-4xl">🌴</span>
        </div>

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

        {/* Vision Section */}
        <div className="max-w-2xl mx-auto mt-4 p-6 rounded-xl border border-gold/10 bg-forest-deep/40 backdrop-blur-sm opacity-0 animate-fade-in-up animate-delay-3">
          <h3 className="text-xl font-cinzel font-bold text-gold mb-3">{t('hero.vision_title')}</h3>
          <p className="text-sm md:text-base text-champagne/50 font-cormorant leading-relaxed">
            {t('hero.vision_text')}
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center opacity-0 animate-fade-in-up animate-delay-4">
          <button
            onClick={() => navigate('/dashboard')}
            className="px-8 py-4 rounded-lg bg-gold text-accent-foreground font-cinzel tracking-wider text-sm hover:bg-gold-light transition-all duration-300 shadow-gold"
          >
            {t('hero.explore')}
          </button>
          <button
            onClick={() => navigate('/dashboard')}
            className="px-8 py-4 rounded-lg border border-gold/30 text-champagne font-cinzel tracking-wider text-sm hover:border-gold hover:bg-gold/10 transition-all duration-300"
          >
            {t('hero.farms')}
          </button>
        </div>

        {/* Auth CTA */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center opacity-0 animate-fade-in-up animate-delay-4">
          <button
            onClick={() => navigate('/auth')}
            className="px-6 py-3 rounded-lg border border-champagne/20 text-champagne/60 font-cinzel tracking-wider text-xs hover:border-champagne/40 hover:text-champagne transition-all"
          >
            {t('nav.signup')}
          </button>
          <button
            onClick={() => navigate('/auth')}
            className="px-6 py-3 rounded-lg border border-champagne/20 text-champagne/60 font-cinzel tracking-wider text-xs hover:border-champagne/40 hover:text-champagne transition-all"
          >
            {t('nav.login')}
          </button>
        </div>

        {/* Bio badge */}
        <div className="inline-block mt-6 px-6 py-3 rounded-full border border-gold/20 bg-forest-deep/50 backdrop-blur-sm shimmer">
          <p className="text-xs md:text-sm text-gold/80 tracking-wider">
            🌿 {t('hero.bio_badge')}
          </p>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gold/40 hover:text-gold transition-colors animate-bounce"
        aria-label="Scroll down"
      >
        <ChevronDown className="w-8 h-8" />
      </button>

      {/* Fun Facts Popup */}
      {showFunFacts && <FunFactsPopup onClose={() => setShowFunFacts(false)} />}
    </section>
  );
};

export default HeroSection;
