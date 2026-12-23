export type AccountContext = 'user' | 'organizer';
export type VerificationFlow = 'registration' | 'recovery';
export type LoginMethod = 'email' | 'phone';

export interface PublicUser {
  name: string;
  role: 'user';
  email: string;
}

export interface Challenge {
  step: 'otp' | 'password';
  channel: 'email';
  destination: string;
  resendAt: number;
  expiresAt: number;
  resumed?: boolean;
}

export type VerifiedAccount = { role: 'user' } | { role: 'organizer'; status: 'active' | 'pending_approval' | 'disabled' };
type VerificationResult = Challenge | { step: 'account'; account: VerifiedAccount };

export interface Verification {
  challenge: Challenge | null;
  channels: 'email'[];
  requiredChannel?: 'email';
}

type LoginResult = PublicUser | {
  name: string;
  role: 'organizer';
  handoff: { endpoint: string; code: string };
};

export interface RegistrationDetails {
  name: string;
  email: string;
  phone: string;
  description?: string;
}

const apiPath = '/api/v1/public-auth';

export class PublicAuthError extends Error {
  constructor(message: string, readonly status: number, readonly code?: string, readonly field?: string) {
    super(message);
    this.name = 'PublicAuthError';
  }
}

export async function request<T>(path: string, init?: RequestInit): Promise<T> {
  let response: Response;
  try {
    response = await fetch(apiPath + path, { credentials: 'same-origin', cache: 'no-store', ...init });
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') throw error;
    throw new PublicAuthError('Could not connect. Please try again.', 503);
  }
  if (response.status === 204) return undefined as T;
  const payload = await response.json().catch(() => null);
  if (!response.ok) {
    const message = typeof payload?.message === 'string' ? payload.message :
      'Ticketwale authentication is temporarily unavailable. Please try again.';
    throw new PublicAuthError(message, response.status, typeof payload?.code === 'string' ? payload.code : undefined,
      typeof payload?.field === 'string' ? payload.field : undefined);
  }
  if (!payload || payload.success !== true) {
    throw new PublicAuthError('Ticketwale authentication is temporarily unavailable. Please try again.', 503);
  }
  return payload.data as T;
}

const post = <T,>(path: string, body: object) => request<T>(path, {
  method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body),
});

export async function currentUser(signal?: AbortSignal): Promise<PublicUser | null> {
  try {
    const user = await request<PublicUser>('/currentUser', { signal });
    if (user?.role !== 'user' || typeof user.name !== 'string' || typeof user.email !== 'string') {
      throw new PublicAuthError('The user session could not be confirmed.', 503);
    }
    return user;
  } catch (error) {
    if (error instanceof PublicAuthError && error.status === 401) return null;
    throw error;
  }
}

export const logout = () => request<void>('/session', { method: 'DELETE' });
export const login = (context: AccountContext, identifier: string, password: string) =>
  post<LoginResult>('/login', { context, identifier, password });
export const verification = (role: AccountContext, flow: VerificationFlow, signal?: AbortSignal) =>
  request<Verification>('/verification?' + new URLSearchParams({ flow, role }), { signal });
export const register = (role: AccountContext, details: RegistrationDetails) =>
  post<Challenge>('/' + role + '/register', details);
export const recover = (role: AccountContext, method: LoginMethod, identifier: string) =>
  post<Challenge>('/forgot-password', { role, [method]: identifier });
export const verifyOtp = (role: AccountContext, flow: VerificationFlow, code: string) =>
  post<VerificationResult>(flow === 'registration' ? '/register/verify-otp' : '/forgot-password/verify-otp', { role, code });
export const resendOtp = (role: AccountContext, flow: VerificationFlow) =>
  post<Challenge>(flow === 'registration' ? '/register/resend-otp' : '/forgot-password/resend-otp', { role });
export const setPassword = (role: AccountContext, flow: VerificationFlow, password: string, confirmPassword: string) =>
  post<PublicUser | { status: 'pending_approval' } | undefined>(
    flow === 'registration' ? '/register/set-password' : '/reset-password', { role, password, confirmPassword },
  );

export function handoffOrganizer({ endpoint, code }: { endpoint: string; code: string }) {
  const target = new URL(endpoint);
  const local = ['localhost', '127.0.0.1', '[::1]'].includes(target.hostname);
  if ((target.protocol !== 'https:' && !(local && target.protocol === 'http:')) || target.username ||
    target.password || target.search || target.hash || target.pathname !== '/api/v1/auth/organizer-handoff' ||
    !/^[A-Za-z0-9_-]{32,128}$/.test(code)) {
    throw new PublicAuthError('The Organizer sign-in destination is unavailable.', 503);
  }
  const form = document.createElement('form');
  form.method = 'POST';
  form.action = target.href;
  const input = document.createElement('input');
  input.type = 'hidden';
  input.name = 'code';
  input.value = code;
  form.append(input);
  document.body.append(form);
  try { form.submit(); } finally { form.remove(); }
}
