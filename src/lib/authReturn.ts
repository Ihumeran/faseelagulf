export const AUTH_RETURN_KEY = 'faseela-auth-return';
export const LANGUAGE_KEY = 'faseela-language';

export function authDestination(value: string | null): '/dashboard' | '/farmers' {
  return value === '/farmers' ? '/farmers' : '/dashboard';
}

export function hasOAuthCallback(url: URL): boolean {
  const hash = new URLSearchParams(url.hash.slice(1));
  return ['access_token', 'error', 'error_description'].some(key => hash.has(key)) ||
    ['code', 'error', 'error_description'].some(key => url.searchParams.has(key));
}

export function savedLanguage(value: string | null): 'en' | 'ar' | null {
  return value === 'en' || value === 'ar' ? value : null;
}

export function clearOAuthCallback(): void {
  const url = new URL(window.location.href);
  const hash = new URLSearchParams(url.hash.slice(1));
  const keys = ['code', 'access_token', 'refresh_token', 'expires_at', 'expires_in', 'token_type', 'type', 'provider_token', 'provider_refresh_token', 'error', 'error_code', 'error_description'];
  keys.forEach(key => url.searchParams.delete(key));
  if (keys.some(key => hash.has(key))) url.hash = '';
  window.history.replaceState(window.history.state, '', url.pathname + url.search + url.hash);
}
