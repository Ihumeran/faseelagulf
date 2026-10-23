import { useEffect, useState, type ReactNode } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { LoaderCircle } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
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

  useEffect(() => {
    if (!isReturning()) return;
    setState('restoring');
    let active = true;
    let settled = false;
    const destination = authDestination(sessionStorage.getItem(AUTH_RETURN_KEY));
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

  if (state === 'ready') return children;
  return <main className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center gap-5 p-6 text-center">
    {state === 'restoring' ? <>
      <LoaderCircle className="h-8 w-8 animate-spin text-gold" aria-hidden="true" />
      <p role="status">Completing sign-in… <span lang="ar" dir="rtl">جارٍ إكمال تسجيل الدخول…</span></p>
    </> : <>
      <p role="alert">Sign-in could not be completed. Please try again.</p>
      <p lang="ar" dir="rtl">تعذّر إكمال تسجيل الدخول. يرجى المحاولة مرة أخرى.</p>
      <Button onClick={() => { setState('ready'); navigate('/auth', { replace: true }); }}>Try again / إعادة المحاولة</Button>
    </>}
  </main>;
}