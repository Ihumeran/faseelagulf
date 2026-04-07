import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useNavigate } from 'react-router-dom';
import { ShoppingCart, Wheat, ArrowLeft, Mail, Lock, User, Phone } from 'lucide-react';
import faseelaLogo from '@/assets/faseela-logo.jpg';

type AuthMode = 'choose' | 'signup-buyer' | 'signup-seller' | 'login';

const Auth = () => {
  const { t, lang } = useLanguage();
  const navigate = useNavigate();
  const [mode, setMode] = useState<AuthMode>('choose');

  return (
    <div className="min-h-screen bg-gradient-hero flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Back button */}
        <button
          onClick={() => mode === 'choose' ? navigate('/') : setMode('choose')}
          className="flex items-center gap-2 text-champagne/40 hover:text-champagne mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm font-cormorant">{t('nav.back')}</span>
        </button>

        <div className="bg-gradient-card border border-gold/20 rounded-2xl p-8 shadow-card">
          <img src={faseelaLogo} alt="Faseela" className="w-16 h-16 rounded-full object-cover mx-auto mb-3" />
          <h2 className="text-3xl font-cinzel font-bold text-champagne text-center tracking-wider mb-2">
            {lang === 'ar' ? 'فصيلة' : 'Faseela'}
          </h2>

          {/* Role Selection */}
          {mode === 'choose' && (
            <div className="space-y-6 mt-8">
              <p className="text-center text-champagne/50 font-cormorant">{t('auth.choose_role')}</p>
              
              <div className="grid grid-cols-1 gap-4">
                <button
                  onClick={() => setMode('signup-buyer')}
                  className="group p-6 rounded-xl border border-gold/20 hover:border-gold/50 bg-forest-deep/30 hover:bg-gold/5 transition-all text-start"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-full bg-gold/10 flex items-center justify-center group-hover:bg-gold/20 transition-colors">
                      <ShoppingCart className="w-7 h-7 text-gold" />
                    </div>
                    <div>
                      <h3 className="text-lg font-cinzel font-bold text-champagne">{t('auth.buyer')}</h3>
                      <p className="text-sm text-champagne/40 font-cormorant">{t('auth.buyer_desc')}</p>
                    </div>
                  </div>
                </button>

                <button
                  onClick={() => setMode('signup-seller')}
                  className="group p-6 rounded-xl border border-gold/20 hover:border-gold/50 bg-forest-deep/30 hover:bg-gold/5 transition-all text-start"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-full bg-gold/10 flex items-center justify-center group-hover:bg-gold/20 transition-colors">
                      <Wheat className="w-7 h-7 text-gold" />
                    </div>
                    <div>
                      <h3 className="text-lg font-cinzel font-bold text-champagne">{t('auth.seller')}</h3>
                      <p className="text-sm text-champagne/40 font-cormorant">{t('auth.seller_desc')}</p>
                    </div>
                  </div>
                </button>
              </div>

              <p className="text-center text-sm text-champagne/30 font-cormorant">
                {t('auth.have_account')}{' '}
                <button onClick={() => setMode('login')} className="text-gold hover:text-gold-light transition-colors">
                  {t('nav.login')}
                </button>
              </p>
            </div>
          )}

          {/* Sign Up Forms */}
          {(mode === 'signup-buyer' || mode === 'signup-seller') && (
            <div className="space-y-5 mt-6">
              <p className="text-center text-sm text-gold/60 font-cinzel uppercase tracking-wider">
                {mode === 'signup-buyer' ? t('auth.buyer_signup') : t('auth.seller_signup')}
              </p>

              <div className="space-y-3">
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-champagne/30" />
                  <input
                    type="text"
                    placeholder={t('auth.full_name')}
                    className="w-full pl-10 pr-4 py-3 rounded-lg bg-forest-deep/50 border border-gold/20 text-champagne placeholder:text-champagne/30 focus:border-gold focus:outline-none text-sm"
                  />
                </div>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-champagne/30" />
                  <input
                    type="email"
                    placeholder={t('auth.email')}
                    className="w-full pl-10 pr-4 py-3 rounded-lg bg-forest-deep/50 border border-gold/20 text-champagne placeholder:text-champagne/30 focus:border-gold focus:outline-none text-sm"
                  />
                </div>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-champagne/30" />
                  <input
                    type="tel"
                    placeholder={t('auth.phone')}
                    className="w-full pl-10 pr-4 py-3 rounded-lg bg-forest-deep/50 border border-gold/20 text-champagne placeholder:text-champagne/30 focus:border-gold focus:outline-none text-sm"
                  />
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-champagne/30" />
                  <input
                    type="password"
                    placeholder={t('auth.password')}
                    className="w-full pl-10 pr-4 py-3 rounded-lg bg-forest-deep/50 border border-gold/20 text-champagne placeholder:text-champagne/30 focus:border-gold focus:outline-none text-sm"
                  />
                </div>

                {mode === 'signup-seller' && (
                  <div className="p-4 rounded-lg bg-forest-deep/50 border border-gold/10">
                    <label className="text-xs text-gold/60 uppercase tracking-wider block mb-2">{t('auth.select_farm')}</label>
                    <select className="w-full p-3 rounded-lg bg-forest-deep border border-gold/20 text-champagne text-sm focus:border-gold focus:outline-none">
                      <option value="">{t('auth.choose_farm')}</option>
                      <option value="mudayrib">Al Mudayrib Farm</option>
                      <option value="nizwa">Nizwa Date Market</option>
                      <option value="birkat">Birkat Al Mawz Farms</option>
                      <option value="hamra">Al Hamra Heritage Farms</option>
                      <option value="suwaiq">Suwaiq Farms</option>
                      <option value="ibra">Ibra Date Farms</option>
                      <option value="rustaq">Rustaq Farms</option>
                      <option value="new">{t('auth.add_new_farm')}</option>
                    </select>
                  </div>
                )}
              </div>

              <button className="w-full py-3 rounded-lg bg-gold text-accent-foreground font-cinzel tracking-wider text-sm hover:bg-gold-light transition-all shadow-gold">
                {t('nav.signup')}
              </button>

              <p className="text-center text-sm text-champagne/30 font-cormorant">
                {t('auth.have_account')}{' '}
                <button onClick={() => setMode('login')} className="text-gold hover:text-gold-light transition-colors">
                  {t('nav.login')}
                </button>
              </p>
            </div>
          )}

          {/* Login */}
          {mode === 'login' && (
            <div className="space-y-5 mt-6">
              <p className="text-center text-sm text-gold/60 font-cinzel uppercase tracking-wider">
                {t('auth.welcome_back')}
              </p>

              <div className="space-y-3">
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-champagne/30" />
                  <input
                    type="email"
                    placeholder={t('auth.email')}
                    className="w-full pl-10 pr-4 py-3 rounded-lg bg-forest-deep/50 border border-gold/20 text-champagne placeholder:text-champagne/30 focus:border-gold focus:outline-none text-sm"
                  />
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-champagne/30" />
                  <input
                    type="password"
                    placeholder={t('auth.password')}
                    className="w-full pl-10 pr-4 py-3 rounded-lg bg-forest-deep/50 border border-gold/20 text-champagne placeholder:text-champagne/30 focus:border-gold focus:outline-none text-sm"
                  />
                </div>
              </div>

              <button className="w-full py-3 rounded-lg bg-gold text-accent-foreground font-cinzel tracking-wider text-sm hover:bg-gold-light transition-all shadow-gold">
                {t('nav.login')}
              </button>

              <p className="text-center text-sm text-champagne/30 font-cormorant">
                {t('auth.no_account')}{' '}
                <button onClick={() => setMode('choose')} className="text-gold hover:text-gold-light transition-colors">
                  {t('nav.signup')}
                </button>
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Auth;
