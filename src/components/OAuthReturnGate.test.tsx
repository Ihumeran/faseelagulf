import { cleanup, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { Session } from '@supabase/supabase-js';
import OAuthReturnGate from './OAuthReturnGate';
import { AUTH_RETURN_KEY } from '@/lib/authReturn';

const auth = vi.hoisted(() => ({ getSession: vi.fn(), onAuthStateChange: vi.fn() }));
vi.mock('@/integrations/supabase/client', () => ({ supabase: { auth } }));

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
    expect(screen.queryByText('Signed-out website')).not.toBeInTheDocument();
    expect(window.location.hash).toBe('');
  });

  it('restores the farmer return without changing it to shopping', async () => {
    sessionStorage.setItem(AUTH_RETURN_KEY, '/farmers');
    auth.getSession.mockResolvedValue({ data: { session: { user: { id: 'farmer' } } }, error: null });
    mount();
    await waitFor(() => expect(screen.getByText('Farmer destination')).toBeInTheDocument());
  });
});