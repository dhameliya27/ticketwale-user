import type { LoginMethod } from './authApi';

const emailFormat = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const mobileFormat = /^\+?[\d\s()-]+$/;

export function normalizeIdentifier(input: string, method: LoginMethod) {
  const value = input.trim();
  if (method === 'email') {
    const normalized = value.toLowerCase();
    if (normalized.length > 100 || !emailFormat.test(normalized)) throw new Error('Enter a valid email address.');
    return normalized;
  }
  const digits = value.replace(/\D/g, '');
  const normalized = /^91\d{10}$/.test(digits) ? digits.slice(2) : digits;
  if (!mobileFormat.test(value) || !/^\d{10}$/.test(normalized)) throw new Error('Enter a valid 10-digit mobile number.');
  return normalized;
}

export function validatePassword(password: string, confirmation: string) {
  const bytes = new TextEncoder().encode(password).length;
  if ([...password].length < 8 || bytes > 72) {
    return { field: 'password', message: 'Use at least 8 characters and at most 72 UTF-8 bytes.' };
  }
  if (password !== confirmation) return { field: 'confirmPassword', message: 'The passwords do not match.' };
}
