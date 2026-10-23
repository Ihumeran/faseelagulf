import { useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { lovable } from '@/integrations/lovable/index';
import { toast } from 'sonner';
import { useLanguage } from '@/contexts/LanguageContext';
import { useNavigate } from 'react-router-dom';
import { ShoppingCart, Wheat, ArrowLeft, Mail, Lock, User, Phone } from 'lucide-react';
import faseelaLogo from '@/assets/faseela-logo.jpg';
import { AUTH_RETURN_KEY } from '@/lib/authReturn';
import { Button } from '@/components/ui/button';

type AuthMode = 'choose' | 'signup-buyer' | 'signup-seller' | 'login';

const Auth = () => {
  const { t, lang } = useLanguage();
  const navigate = useNavigate();
  const [mode, setMode] = useState<AuthMode>('choose');
  const [name, setName] = useState(''); const [email, setEmail] = useState(''); const [phone, setPhone] = useState(''); const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const ar = lang === 'ar';
  const done = () => navigate(mode === 'signup-seller' ? '/farmers' : '/dashboard');
  const submit = async () => {
    if (!email || password.length < 6) { toast.error(ar ? 'أدخل بريدًا وكلمة مرور (6 أحرف على الأقل)' : 'Enter an email and a password of at least 6 characters'); return; }
    setBusy(true);
    if (mode === 'login') {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      setBusy(false);
      if (error) { toast.error(error.message); return; }
      navigate('/dashboard');
    } else {
      const { data, error } = await supabase.auth.signUp({ email, password, options: { emailRedirectTo: window.location.origin, data: { full_name: name, phone } } });
      setBusy(false);
      if (error) { toast.error(error.message); return; }
      if (data.session) done(); else toast.success(ar ? 'تحقق من بريدك لتأكيد الحساب' : 'Check your email to confirm your account');
    }
  };
  const google = async () => {
    setBusy(true);
    sessionStorage.setItem(AUTH_RETURN_KEY, mode === 'signup-seller' ? '/farmers' : '/dashboard');
    try {
      const r = await lovable.auth.signInWithOAuth('google', { redirect_uri: window.location.origin });
      if (r.error) throw r.error;
      if (!r.redirected) navigate('/', { replace: true });
    } catch {
      sessionStorage.removeItem(AUTH_RETURN_KEY);
      toast.error(ar ? 'تعذّر تسجيل الدخول عبر Google. يرجى المحاولة مرة أخرى.' : 'Google sign-in failed. Please try again.');
    } finally { setBusy(false); }
  };
  const googleBtn = (
    <Button variant="outline" disabled={busy} type="button" onClick={google} className="w-full h-auto py-3 rounded-lg border border-gold/30 text-champagne text-sm hover:bg-gold/5 transition-all">
      {ar ? 'المتابعة باستخدام Google' : 'Continue with Google'}
    </Button>
  );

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
                    placeholder={t('auth.full_name')} value={name} onChange={e => setName(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-lg bg-forest-deep/50 border border-gold/20 text-champagne placeholder:text-champagne/30 focus:border-gold focus:outline-none text-sm"
                  />
                </div>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-champagne/30" />
                  <input
                    type="email"
                    placeholder={t('auth.email')} value={email} onChange={e => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-lg bg-forest-deep/50 border border-gold/20 text-champagne placeholder:text-champagne/30 focus:border-gold focus:outline-none text-sm"
                  />
                </div>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-champagne/30" />
                  <input
                    type="tel"
                    placeholder={t('auth.phone')} value={phone} onChange={e => setPhone(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-lg bg-forest-deep/50 border border-gold/20 text-champagne placeholder:text-champagne/30 focus:border-gold focus:outline-none text-sm"
                  />
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-champagne/30" />
                  <input
                    type="password"
                    placeholder={t('auth.password')} value={password} onChange={e => setPassword(e.target.value)}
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

              <button disabled={busy} onClick={submit} className="w-full py-3 rounded-lg bg-gold disabled:opacity-60 text-accent-foreground font-cinzel tracking-wider text-sm hover:bg-gold-light transition-all shadow-gold">
                {t('nav.signup')}
              </button>

              {googleBtn}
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
                    placeholder={t('auth.email')} value={email} onChange={e => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-lg bg-forest-deep/50 border border-gold/20 text-champagne placeholder:text-champagne/30 focus:border-gold focus:outline-none text-sm"
                  />
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-champagne/30" />
                  <input
                    type="password"
                    placeholder={t('auth.password')} value={password} onChange={e => setPassword(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-lg bg-forest-deep/50 border border-gold/20 text-champagne placeholder:text-champagne/30 focus:border-gold focus:outline-none text-sm"
                  />
                </div>
              </div>

              <button disabled={busy} onClick={submit} className="w-full py-3 rounded-lg bg-gold disabled:opacity-60 text-accent-foreground font-cinzel tracking-wider text-sm hover:bg-gold-light transition-all shadow-gold">
                {t('nav.login')}
              </button>

              {googleBtn}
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
