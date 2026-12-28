import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { LoaderCircle } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { lovable } from '@/integrations/lovable/index';
import { Button } from '@/components/ui/button';
import { AUTH_RETURN_KEY, authDestination, clearOAuthCallback, hasOAuthCallback } from '@/lib/authReturn';

function isReturning() {
  return hasOAuthCallback(new URL(window.location.href)) ||
    (window.location.pathname === '/' && Boolean(sessionStorage.getItem(AUTH_RETURN_KEY)));
}

export default function OAuthReturnGate({ children }: { children: ReactNode }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [state, setState] = useState<'ready' | 'restoring' | 'failed'>(() => isReturning() ? 'restoring' : 'ready');
  const [retrying, setRetrying] = useState(false);
  const [retryError, setRetryError] = useState(false);
  const destinationRef = useRef<'/dashboard' | '/farmers'>('/dashboard');

  useEffect(() => {
    if (!isReturning()) return;
    setState('restoring');
    let active = true;
    let settled = false;
    const destination = authDestination(sessionStorage.getItem(AUTH_RETURN_KEY));
    destinationRef.current = destination;
    const fail = () => {
      if (!active || settled) return;
      settled = true;
      sessionStorage.removeItem(AUTH_RETURN_KEY);
      clearOAuthCallback();
      setState('failed');
    };
    const finish = () => {
      if (!active || settled) return;
      settled = true;
      sessionStorage.removeItem(AUTH_RETURN_KEY);
      clearOAuthCallback();
      navigate(destination, { replace: true });
      setState('ready');
    };
    // The Cloud client owns token validation, persistence and URL callback parsing.
    // Never render the signed-out website while its initialization is in flight.
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session) finish();
    });
    const timeout = window.setTimeout(fail, 20000);
    supabase.auth.getSession().then(({ data: result, error }) => {
      if (error) fail();
      else if (result.session) finish();
      else fail();
    }).catch(fail);
    return () => {
      active = false;
      window.clearTimeout(timeout);
      data.subscription.unsubscribe();
    };
  }, [location.key, navigate]);

  const retryGoogle = async () => {
    const destination = destinationRef.current;
    setRetrying(true);
    setRetryError(false);
    sessionStorage.setItem(AUTH_RETURN_KEY, destination);
    try {
      const result = await lovable.auth.signInWithOAuth('google', { redirect_uri: window.location.origin });
      if (result.error) throw result.error;
      if (result.redirected) {
        setRetrying(false);
        return;
      }
      const { data, error } = await supabase.auth.getSession();
      if (error || !data.session) throw error ?? new Error('Google sign-in did not restore a session');
      sessionStorage.removeItem(AUTH_RETURN_KEY);
      clearOAuthCallback();
      navigate(destination, { replace: true });
      setState('ready');
    } catch {
      sessionStorage.removeItem(AUTH_RETURN_KEY);
      setRetryError(true);
      setRetrying(false);
    }
  };

  if (state === 'ready') return children;
  return <main className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center gap-5 p-6 text-center">
    {state === 'restoring' ? <>
      <LoaderCircle className="h-8 w-8 animate-spin text-gold" aria-hidden="true" />
      <p role="status">Completing sign-in… <span lang="ar" dir="rtl">جارٍ إكمال تسجيل الدخول…</span></p>
    </> : <>
      <div role="alert" className="max-w-lg space-y-3">
        <h1 className="text-2xl font-cinzel text-champagne">Google sign-in didn’t complete</h1>
        <p>We couldn’t restore your session, so you’re still signed out. Try Google sign-in again.</p>
        <p lang="ar" dir="rtl">تعذّر إكمال تسجيل الدخول عبر Google واستعادة جلستك، لذا ما زلت غير مسجّل للدخول. يرجى المحاولة مرة أخرى.</p>
      </div>
      {retryError && <p className="max-w-md text-sm text-destructive">
        Google sign-in could not be started. Please try again.
        <span lang="ar" dir="rtl" className="block">تعذّر بدء تسجيل الدخول عبر Google. يرجى المحاولة مرة أخرى.</span>
      </p>}
      <Button onClick={retryGoogle} disabled={retrying}>
        {retrying ? 'Opening Google sign-in… / جارٍ فتح تسجيل الدخول…' : 'Try Google sign-in again / إعادة المحاولة عبر Google'}
      </Button>
    </>}
  </main>;
}
