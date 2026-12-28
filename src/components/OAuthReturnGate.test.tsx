import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { Session } from '@supabase/supabase-js';
import OAuthReturnGate from './OAuthReturnGate';
import { AUTH_RETURN_KEY } from '@/lib/authReturn';

const auth = vi.hoisted(() => ({ getSession: vi.fn(), onAuthStateChange: vi.fn() }));
vi.mock('@/integrations/supabase/client', () => ({ supabase: { auth } }));
const googleAuth = vi.hoisted(() => ({ signInWithOAuth: vi.fn() }));
vi.mock('@/integrations/lovable/index', () => ({ lovable: { auth: googleAuth } }));

afterEach(() => {
  cleanup();
  sessionStorage.clear();
  window.history.replaceState(null, '', '/');
  vi.resetAllMocks();
});

function mount() {
  auth.onAuthStateChange.mockReturnValue({ data: { subscription: { unsubscribe: vi.fn() } } });
  return render(<MemoryRouter initialEntries={['/']}><OAuthReturnGate>
    <Routes>
      <Route path="/" element={<div>Signed-out website</div>} />
      <Route path="/dashboard" element={<div>Authenticated shopping destination</div>} />
      <Route path="/farmers" element={<div>Farmer destination</div>} />
    </Routes>
  </OAuthReturnGate></MemoryRouter>);
}

describe('OAuth return session barrier', () => {
  it('waits for a session before displaying the shopping destination', async () => {
    sessionStorage.setItem(AUTH_RETURN_KEY, '/dashboard');
    let resolveSession: ((value: { data: { session: Pick<Session, 'user'> }; error: null }) => void) | undefined;
    auth.getSession.mockReturnValue(new Promise(resolve => { resolveSession = resolve; }));
    mount();
    expect(screen.getByRole('status')).toBeInTheDocument();
    expect(screen.queryByText('Signed-out website')).not.toBeInTheDocument();
    resolveSession?.({ data: { session: { user: { id: 'shopper' } as Session['user'] } }, error: null });
    expect(await screen.findByText('Authenticated shopping destination')).toBeInTheDocument();
    expect(sessionStorage.getItem(AUTH_RETURN_KEY)).toBeNull();
  });

  it('shows a retry error rather than a signed-out website when restoration fails', async () => {
    window.history.replaceState(null, '', '/#error=access_denied');
    auth.getSession.mockResolvedValue({ data: { session: null }, error: new Error('Denied') });
    mount();
    expect(await screen.findByRole('alert')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Google sign-in didn’t complete' })).toBeInTheDocument();
    expect(screen.getByText('We couldn’t restore your session, so you’re still signed out. Try Google sign-in again.')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Try Google sign-in again/ })).toBeInTheDocument();
    expect(screen.queryByText('Signed-out website')).not.toBeInTheDocument();
    expect(window.location.hash).toBe('');
  });

  it('retries Google sign-in and continues to shopping when the session is restored', async () => {
    sessionStorage.setItem(AUTH_RETURN_KEY, '/dashboard');
    auth.getSession
      .mockResolvedValueOnce({ data: { session: null }, error: new Error('Missing session') })
      .mockResolvedValueOnce({ data: { session: { user: { id: 'shopper' } } }, error: null });
    googleAuth.signInWithOAuth.mockResolvedValue({ error: null, redirected: false });
    mount();
    fireEvent.click(await screen.findByRole('button', { name: /Try Google sign-in again/ }));
    expect(await screen.findByText('Authenticated shopping destination')).toBeInTheDocument();
    expect(googleAuth.signInWithOAuth).toHaveBeenCalledWith('google', { redirect_uri: window.location.origin });
    expect(sessionStorage.getItem(AUTH_RETURN_KEY)).toBeNull();
  });

  it('keeps a useful retry option when Google sign-in cannot be restarted', async () => {
    sessionStorage.setItem(AUTH_RETURN_KEY, '/dashboard');
    auth.getSession.mockResolvedValue({ data: { session: null }, error: new Error('Missing session') });
    googleAuth.signInWithOAuth.mockResolvedValue({ error: new Error('Provider unavailable'), redirected: false });
    mount();
    const retry = await screen.findByRole('button', { name: /Try Google sign-in again/ });
    fireEvent.click(retry);
    expect(await screen.findByText('Google sign-in could not be started. Please try again.')).toBeInTheDocument();
    expect(retry).toBeEnabled();
    expect(sessionStorage.getItem(AUTH_RETURN_KEY)).toBeNull();
  });

  it('restores the farmer return without changing it to shopping', async () => {
    sessionStorage.setItem(AUTH_RETURN_KEY, '/farmers');
    auth.getSession.mockResolvedValue({ data: { session: { user: { id: 'farmer' } } }, error: null });
    mount();
    await waitFor(() => expect(screen.getByText('Farmer destination')).toBeInTheDocument());
  });
});
