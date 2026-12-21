'use client';

import { useRouter } from 'next/navigation';
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { AuthDialog, type AuthTab, type SavedChallenge } from './AuthDialog';
import { useSnackbar } from '../../components/feedback/SnackbarProvider';
import { currentUser, logout, verification, type AccountContext, type PublicUser, type VerificationFlow } from './authApi';

export const accountLinks = [
  { label: 'My Profile', href: '/account/profile' },
  { label: 'My Bookings', href: '/account/bookings' },
  { label: 'My Tickets', href: '/account/tickets' },
] as const;

interface OpenOptions {
  context: AccountContext;
  tab?: AuthTab;
  returnTo?: string;
  exitToHome?: boolean;
  restore?: boolean;
  email?: string;
  recovery?: boolean;
}

interface Session {
  user: PublicUser | null;
  loading: boolean;
  error: string;
}

interface AuthContext extends Session {
  openAuth: (options: OpenOptions) => void;
  refresh: () => Promise<void>;
  signOut: () => Promise<void>;
}

const Auth = createContext<AuthContext | null>(null);
const flowOrder: VerificationFlow[] = ['registration', 'recovery'];

function changeDialogMarker(context?: AccountContext) {
  const url = new URL(window.location.href);
  if (context) url.searchParams.set('auth', context);
  else url.searchParams.delete('auth');
  window.history.replaceState(window.history.state, '', url.pathname + url.search + url.hash);
}

async function latestChallenge(context: AccountContext): Promise<SavedChallenge | undefined> {
  const signal = AbortSignal.timeout(3500);
  const checks = await Promise.allSettled(flowOrder.map(async flow => {
    const { challenge } = await verification(context, flow, signal);
    return challenge ? { flow, challenge } : undefined;
  }));
  return checks.flatMap(result => result.status === 'fulfilled' && result.value ? [result.value] : [])
    .sort((a, b) => b.challenge.resendAt - a.challenge.resendAt)[0];
}

export function PublicAuthProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const notify = useSnackbar();
  const [session, setSession] = useState<Session>({ user: null, loading: true, error: '' });
  const [dialog, setDialog] = useState<(OpenOptions & { id: number; resume?: SavedChallenge }) | null>(null);
  const sessionVersion = useRef(0);
  const dialogVersion = useRef(0);

  const refresh = useCallback(async () => {
    const version = ++sessionVersion.current;
    setSession(previous => ({ ...previous, loading: true, error: '' }));
    try {
      const user = await currentUser(AbortSignal.timeout(8000));
      if (sessionVersion.current === version) setSession({ user, loading: false, error: '' });
    } catch (error) {
      if (sessionVersion.current === version) setSession({ user: null, loading: false,
        error: error instanceof Error ? error.message : 'The session could not be checked.' });
    }
  }, []);

  const openAuth = useCallback((options: OpenOptions) => {
    const id = ++dialogVersion.current;
    changeDialogMarker(options.context);
    if (!options.restore) {
      setDialog({ ...options, id });
      return;
    }
    void latestChallenge(options.context).then(resume => {
      if (id === dialogVersion.current && new URL(window.location.href).searchParams.get('auth') === options.context) {
        setDialog({ ...options, id, resume });
      }
    });
  }, []);

  useEffect(() => { void refresh(); }, [refresh]);
  useEffect(() => {
    const { pathname, searchParams } = new URL(window.location.href);
    if (pathname === '/login' || pathname === '/verify-otp') return;
    const context = searchParams.get('auth');
    if (context === 'user' || context === 'organizer') openAuth({ context, restore: true });
  }, [openAuth]);

  const dismiss = () => {
    dialogVersion.current += 1;
    changeDialogMarker();
    setDialog(null);
  };

  const signOut = useCallback(async () => {
    await logout();
    sessionVersion.current += 1;
    setSession({ user: null, loading: false, error: '' });
    notify({ severity: 'success', message: 'Signed out successfully.' });
  }, [notify]);

  return <Auth.Provider value={{ ...session, openAuth, refresh, signOut }}>
    {children}
    {dialog && <AuthDialog key={dialog.id} context={dialog.context} initialTab={dialog.tab ?? 'signin'} resume={dialog.resume}
      initialEmail={dialog.email} initialRecovery={dialog.recovery}
      onAccountAction={(context, action, email) => openAuth({ context, email, recovery: action === 'recovery',
        exitToHome: dialog.exitToHome, returnTo: dialog.returnTo })}
      onClose={() => { dismiss(); if (dialog.exitToHome) router.replace('/'); }}
      onAuthenticated={user => {
        sessionVersion.current += 1;
        setSession({ user, loading: false, error: '' });
        dismiss();
        const destination = accountLinks.find(({ href }) => href === dialog.returnTo);
        if (destination) router.replace(destination.href);
        else if (dialog.exitToHome) router.replace('/');
      }} />}
  </Auth.Provider>;
}

export function usePublicAuth() {
  const auth = useContext(Auth);
  if (!auth) throw new Error('Public authentication provider is unavailable.');
  return auth;
}
