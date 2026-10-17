import { useLanguage } from '@/contexts/LanguageContext';
import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import faseelaLogo from '@/assets/faseela-logo.jpg';
import { Menu, X, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useSession } from '@/hooks/useSession';
import { supabase } from '@/integrations/supabase/client';

const Navbar = () => {
  const { t, lang, setLang, isArabic } = useLanguage();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const session = useSession();
  const who = session?.user.user_metadata?.full_name || session?.user.email;
  const signOut = async () => { await supabase.auth.signOut(); setOpen(false); navigate('/'); };

  const navItems = ['nav.home', 'nav.products', 'nav.skincare', 'nav.packaging'];

  const scrollTo = (id: string) => {
    if (location.pathname !== '/') {
      navigate(`/#${id}`);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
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
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => scrollTo('hero')}>
          <img src={faseelaLogo} alt="Faseela" className="w-10 h-10 rounded-full object-cover" />
          <h2 className="text-2xl font-cinzel font-bold text-champagne tracking-widest">
            {isArabic ? 'فصيلة' : 'Faseela'}
          </h2>
        </div>

        {/* Desktop nav */}
        <div className="hidden xl:flex items-center gap-6">
          {navItems.map(key => (
            <Button variant="ghost"
              key={key}
              onClick={() => scrollTo(sectionMap[key])}
              className="text-champagne/70 hover:text-gold transition-colors text-sm tracking-wider uppercase font-cormorant"
            >
              {t(key)}
            </Button>
          ))}
          <Button variant="ghost"
            onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
            className="flex items-center gap-1.5 text-gold/70 hover:text-gold transition-colors text-sm"
          >
            <Globe className="w-4 h-4" />
            {lang === 'en' ? 'العربية' : 'English'}
          </Button>
          <Button variant="ghost"
            onClick={() => navigate('/farmers')}
            className="text-gold hover:text-gold-light transition-colors text-sm tracking-wider uppercase font-cormorant"
          >
            {isArabic ? 'بوابة المزارعين' : "Farmers' Portal"}
          </Button>
          {session ? (
            <div className="flex items-center gap-2">
              <span className="text-champagne/70 text-sm max-w-[160px] truncate" title={who}>{who}</span>
              <Button variant="ghost" onClick={signOut} className="px-4 py-2 rounded-lg border border-gold/30 text-champagne/70 hover:text-champagne text-xs font-cinzel tracking-wider">
                {isArabic ? 'تسجيل الخروج' : 'Sign Out'}
              </Button>
            </div>
          ) : (
          <div className="flex items-center gap-2">
            <Button variant="ghost"
              onClick={() => navigate('/auth')}
              className="px-4 py-2 rounded-lg border border-gold/30 text-champagne/70 hover:border-gold hover:text-champagne text-xs font-cinzel tracking-wider transition-all"
            >
              {t('nav.signup')}
            </Button>
            <Button variant="ghost"
              onClick={() => navigate('/auth')}
              className="px-4 py-2 rounded-lg bg-gold text-accent-foreground text-xs font-cinzel tracking-wider hover:bg-gold-light transition-all shadow-gold"
            >
              {t('nav.login')}
            </Button>
          </div>
          )}
        </div>

        {/* Mobile menu toggle */}
        <Button variant="ghost" aria-label={open ? (isArabic ? "إغلاق القائمة" : "Close menu") : (isArabic ? "فتح القائمة" : "Open menu")} className="xl:hidden text-champagne" onClick={() => setOpen(!open)}>
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </Button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="xl:hidden bg-forest-deep/95 backdrop-blur-lg border-t border-gold/10 px-6 py-4 space-y-3">
          {navItems.map(key => (
            <Button variant="ghost"
              key={key}
              onClick={() => scrollTo(sectionMap[key])}
              className="block w-full text-start text-champagne/70 hover:text-gold transition-colors py-2 tracking-wider uppercase font-cormorant"
            >
              {t(key)}
            </Button>
          ))}
          <Button variant="ghost"
            onClick={() => { setLang(lang === 'en' ? 'ar' : 'en'); setOpen(false); }}
            className="flex items-center gap-1.5 text-gold/70 hover:text-gold transition-colors py-2"
          >
            <Globe className="w-4 h-4" />
            {lang === 'en' ? 'العربية' : 'English'}
          </Button>
          <Button variant="ghost"
            onClick={() => { navigate('/farmers'); setOpen(false); }}
            className="block w-full text-start text-gold py-2 tracking-wider uppercase font-cormorant"
          >
            {isArabic ? 'بوابة المزارعين' : "Farmers' Portal"}
          </Button>
          {session ? (
            <div className="flex items-center justify-between gap-2 pt-2">
              <span className="text-champagne/70 text-sm truncate">{who}</span>
              <Button variant="ghost" onClick={signOut} className="py-2 rounded-lg border border-gold/30 text-champagne/70 text-xs font-cinzel">{isArabic ? 'تسجيل الخروج' : 'Sign Out'}</Button>
            </div>
          ) : (
          <div className="flex gap-2 pt-2">
            <Button variant="ghost"
              onClick={() => { navigate('/auth'); setOpen(false); }}
              className="flex-1 py-2 rounded-lg border border-gold/30 text-champagne/70 text-xs font-cinzel tracking-wider"
            >
              {t('nav.signup')}
            </Button>
            <Button variant="ghost"
              onClick={() => { navigate('/auth'); setOpen(false); }}
              className="flex-1 py-2 rounded-lg bg-gold text-accent-foreground text-xs font-cinzel tracking-wider"
            >
              {t('nav.login')}
            </Button>
          </div>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
