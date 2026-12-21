'use client';

import {
  Box, Button, Chip, CircularProgress, Dialog, DialogContent, DialogTitle,
  IconButton, Stack, SvgIcon, Tab, Tabs, TextField, Typography,
} from '@mui/material';
import Link from 'next/link';
import { useEffect, useId, useRef, useState, type SubmitEvent } from 'react';
import { BrandLogo } from '../../theme/BrandLogo';
import { useSnackbar } from '../../components/feedback/SnackbarProvider';
import {
  currentUser, handoffOrganizer, login, PublicAuthError, recover, register, resendOtp, setPassword, verification, verifyOtp,
  type AccountContext, type Challenge, type LoginMethod, type PublicUser, type RegistrationDetails,
  type Verification, type VerificationFlow, type VerifiedAccount,
} from './authApi';
import { IdentifierField, PasswordField } from './AuthFields';
import { OtpForm } from './OtpForm';
import { normalizeIdentifier, validatePassword } from './validation';

export type AuthTab = 'signin' | 'signup';
export type SavedChallenge = { flow: VerificationFlow; challenge: Challenge };
type Screen = { name: 'credentials' } | { name: 'recovery' } |
  ({ name: 'challenge' } & SavedChallenge) | { name: 'pending'; source: 'registration' | 'login' } |
  { name: 'existing'; account?: VerifiedAccount };

export type AccountAction = 'signin' | 'recovery';
const conflictMessage = "We couldn't complete this sign-up. Try signing in or resetting your password.";
const pendingMessage = 'Your organizer account is currently under review. Our team will contact you once your account is activated.';
const disabledMessage = 'Your account is currently disabled. Please contact the Ticketwale support team.';
const existingUserMessage = 'Your email is already registered as a User. Please sign in using your registered email address.';
const existingOrganizerMessage = 'Your email is already registered as an Organizer. Please sign in from the Organizer portal.';

function accountMessage(account?: VerifiedAccount) {
  if (!account) return conflictMessage;
  if (account.role === 'user') return existingUserMessage;
  if (account.status === 'pending_approval') return pendingMessage;
  return account.status === 'disabled' ? disabledMessage : existingOrganizerMessage;
}

function validateField<T>(name: string, check: () => T): T {
  try { return check(); }
  catch (error) {
    if (!(error instanceof Error)) throw error;
    throw new PublicAuthError(error.message, 400, undefined, name);
  }
}

const emptyDraft = { name: '', email: '', phone: '', description: '' };
const deliveryUnavailable = 'Email verification is unavailable right now.';

const pendingCopy = {
  registration: [
    'Thank you for registering with Ticketwale.',
    'We have successfully received your organizer registration. Our team is currently reviewing your application and will contact you via your registered email address once your account has been activated.',
  ],
  login: [
    'Your organizer account is currently under review.',
    'We have received your registration successfully. Our team will contact you via your registered email address once your account has been activated.',
  ],
} as const;

function fields(event: SubmitEvent<HTMLFormElement>) {
  event.preventDefault();
  const body = new FormData(event.currentTarget);
  return (name: string) => String(body.get(name) ?? '');
}

export function AuthDialog({ context, initialTab, resume, initialEmail, initialRecovery, onClose, onAuthenticated, onAccountAction }: {
  context: AccountContext; initialTab: AuthTab; resume?: SavedChallenge;
  initialEmail?: string; initialRecovery?: boolean;
  onClose: () => void; onAuthenticated: (user: PublicUser) => void;
  onAccountAction: (context: AccountContext, action: AccountAction, email?: string) => void;
}) {
  const notify = useSnackbar();
  const [tab, setTab] = useState<AuthTab>(initialTab);
  const [screen, setScreen] = useState<Screen>(resume ? { name: 'challenge', ...resume } :
    initialRecovery ? { name: 'recovery' } : { name: 'credentials' });
  const [method, setMethod] = useState<LoginMethod>('email');
  const [provider, setProvider] = useState<Verification>();
  const [draft, setDraft] = useState<RegistrationDetails>(emptyDraft);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const active = useRef(false);
  const titleId = useId();
  const tabId = useId();
  const organizer = context === 'organizer';
  const hasDelivery = provider?.channels.includes('email');

  useEffect(() => {
    const controller = new AbortController();
    verification(context, 'registration', controller.signal).then(setProvider)
      .catch(() => { if (!controller.signal.aborted) setProvider({ challenge: null, channels: [] }); });
    return () => controller.abort();
  }, [context]);

  const showCredentials = (next: AuthTab) => {
    setFieldErrors({});
    setTab(next);
    setScreen({ name: 'credentials' });
  };

  const setChallenge = (flow: VerificationFlow, challenge: Challenge) => setScreen({ name: 'challenge', flow, challenge });
  const inputError = (name: string) => ({ error: Boolean(fieldErrors[name]), helperText: fieldErrors[name] });
  const updateMethod = (next: LoginMethod) => { setFieldErrors({}); setMethod(next); };
  const accountActions = (account?: VerifiedAccount) => [
    { label: 'Sign In', run: () => onAccountAction(account?.role ?? context, 'signin', draft.email || initialEmail) },
    { label: 'Forgot Password', run: () => onAccountAction(account?.role ?? context, 'recovery', draft.email || initialEmail) },
  ];
  const showExisting = (account?: VerifiedAccount) => {
    setScreen({ name: 'existing', account });
    notify({ message: accountMessage(account), severity: account?.role === 'organizer' && account.status === 'disabled' ? 'warning' : 'info',
      actions: accountActions(account) });
  };

  async function work(operation: () => Promise<void>) {
    if (active.current) return;
    active.current = true;
    setBusy(true);
    setFieldErrors({});
    try {
      await operation();
    } catch (error) {
      if (error instanceof PublicAuthError && error.code === 'ORGANIZER_PENDING_APPROVAL') {
        setScreen({ name: 'pending', source: 'login' });
        notify({ severity: 'info', message: pendingMessage });
      } else if (error instanceof PublicAuthError && error.code === 'ORGANIZER_DISABLED') {
        notify({ severity: 'warning', message: disabledMessage });
      } else if (error instanceof PublicAuthError && error.code === 'REGISTRATION_UNAVAILABLE') {
        showExisting();
      } else if (error instanceof PublicAuthError && error.field && error.field !== 'code') {
        const field = screen.name === 'recovery' ? 'identifier' : error.field;
        setFieldErrors({ [field]: error.message });
      } else {
        notify({ severity: 'error', message: error instanceof Error ? error.message : 'Something went wrong. Please try again.' });
      }
    } finally {
      active.current = false;
      setBusy(false);
    }
  }

  function submitSignIn(event: SubmitEvent<HTMLFormElement>) {
    const field = fields(event);
    void work(async () => {
      const identifier = validateField('identifier', () => normalizeIdentifier(field('identifier'), method));
      const password = field('password');
      if (!password || new TextEncoder().encode(password).length > 72) {
        throw new PublicAuthError('Enter a valid password.', 400, undefined, 'password');
      }
      const result = await login(context, identifier, password);
      if (result.role === 'organizer') handoffOrganizer(result.handoff);
      notify({ severity: 'success', message: 'Signed in successfully.' });
      if (result.role === 'user') onAuthenticated(result);
    });
  }

  function submitSignUp(event: SubmitEvent<HTMLFormElement>) {
    const field = fields(event);
    void work(async () => {
      const name = field('name').trim();
      const description = field('description').trim();
      setDraft({ name, email: field('email'), phone: field('phone'), description });
      if (name.length < 3 || name.length > 50) throw new PublicAuthError('Enter a name between 3 and 50 characters.', 400, undefined, 'name');
      if (organizer && (description.length < 3 || description.length > 1200)) {
        throw new PublicAuthError('Enter a description between 3 and 1,200 characters.', 400, undefined, 'description');
      }
      const email = validateField('email', () => normalizeIdentifier(field('email'), 'email'));
      const phone = validateField('phone', () => normalizeIdentifier(field('phone'), 'phone'));
      if (!hasDelivery) throw new Error(deliveryUnavailable);
      const challenge = await register(context, { name, email, phone, ...(organizer ? { description } : {}) });
      setChallenge('registration', challenge);
      if (challenge.resumed) notify({ severity: 'info', message: 'Continue your existing sign-up.' });
      else notify({ severity: 'success', message: 'Verification code sent to your email.' });
    });
  }

  function submitRecovery(event: SubmitEvent<HTMLFormElement>) {
    const field = fields(event);
    void work(async () => {
      const identifier = validateField('identifier', () => normalizeIdentifier(field('identifier'), method));
      setChallenge('recovery', await recover(context, method, identifier));
      notify({ severity: 'info', message: 'If the account is eligible, check its verified email for a recovery code.' });
    });
  }

  function submitPassword(event: SubmitEvent<HTMLFormElement>) {
    const field = fields(event);
    if (screen.name !== 'challenge') return;
    const { flow } = screen;
    void work(async () => {
      const password = field('password');
      const confirmation = field('confirmPassword');
      const issue = validatePassword(password, confirmation);
      if (issue) throw new PublicAuthError(issue.message, 400, undefined, issue.field);
      const result = await setPassword(context, flow, password, confirmation);
      if (flow === 'recovery') {
        showCredentials('signin');
        notify({ severity: 'success', message: 'Your password was updated. Sign in with your new password.' });
      } else if (organizer) {
        setScreen({ name: 'pending', source: 'registration' });
        notify({ severity: 'success', message: 'Your Organizer registration was submitted for approval.' });
      } else {
        showCredentials('signin');
        const user = result && 'role' in result ? result : await currentUser();
        notify({ severity: 'success', message: user ? 'Your account is ready. You’re signed in.' : 'Your account is ready. Sign in to continue.' });
        if (user) onAuthenticated(user);
      }
    });
  }

  function editDestination(flow: VerificationFlow) {
    setFieldErrors({});
    if (flow === 'registration') showCredentials('signup');
    else setScreen({ name: 'recovery' });
  }

  const title = screen.name === 'pending' ? 'Pending Approval' :
    screen.name === 'existing' ? 'Account Sign-in' :
    screen.name === 'recovery' ? 'Forgot Password' :
    screen.name === 'challenge' ? (screen.challenge.step === 'otp' ? 'Verify Email Code' :
      screen.flow === 'registration' ? 'Set Password' : 'Reset Password') :
    organizer ? 'Organizer account' : 'Welcome to Ticketwale';

  return <Dialog open onClose={busy ? undefined : onClose} aria-labelledby={titleId} maxWidth="xs" fullWidth
    slotProps={{ paper: { sx: { m: { xs: 1, sm: 3 }, width: { xs: 'calc(100% - 16px)', sm: '100%' },
      maxHeight: { xs: 'calc(100% - 16px)', sm: 'calc(100% - 48px)' }, border: 1, borderColor: 'divider', borderRadius: '20px' } } }}>
    <DialogTitle id={titleId} component="h2" sx={{ px: { xs: 2, sm: 3 }, pt: { xs: 2, sm: 2.5 }, pb: 1 }}>
      <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center', gap: 1, mb: 1.5 }}>
        <BrandLogo width={124} height={35} />
        <IconButton aria-label="Close authentication" disabled={busy} onClick={onClose} size="small">
          <SvgIcon><path d="m6 6 12 12M18 6 6 18" fill="none" stroke="currentColor" strokeWidth={2} /></SvgIcon>
        </IconButton>
      </Stack>
      <Typography component="span" variant="h4" sx={{ fontSize: '1.5rem' }}>{title}</Typography>
    </DialogTitle>
    <DialogContent sx={{ px: { xs: 2, sm: 3 }, pb: { xs: 2, sm: 3 } }} aria-busy={busy}>
      {screen.name === 'credentials' && <>
        <Tabs value={tab} variant="fullWidth" aria-label="Authentication" onChange={(_event, next: AuthTab) => showCredentials(next)}
          sx={{ mb: 2, minHeight: 42, borderBottom: 1, borderColor: 'divider' }}>
          <Tab value="signin" label="Sign In" id={tabId + '-signin'} aria-controls={tabId + '-panel'} disabled={busy}
            sx={{ minHeight: 42, textTransform: 'none' }} />
          <Tab value="signup" label="Sign Up" id={tabId + '-signup'} aria-controls={tabId + '-panel'} disabled={busy}
            sx={{ minHeight: 42, textTransform: 'none' }} />
        </Tabs>
        <Box key={tab} id={tabId + '-panel'} role="tabpanel" aria-labelledby={tabId + '-' + tab}
          sx={{ animation: 'tw-auth-enter .18s ease-out', '@keyframes tw-auth-enter': { from: { opacity: .35 }, to: { opacity: 1 } },
            '@media (prefers-reduced-motion: reduce)': { animation: 'none' } }}>
          {tab === 'signin' ?
            <Stack component="form" spacing={2} onSubmit={submitSignIn} noValidate>
              <IdentifierField method={method} onMethodChange={updateMethod} disabled={busy} error={fieldErrors.identifier} email={initialEmail} />
              <PasswordField name="password" label="Password" autoComplete="current-password" disabled={busy} error={fieldErrors.password} />
              <Button disabled={busy} onClick={() => { setFieldErrors({}); setScreen({ name: 'recovery' }); }}
                sx={{ alignSelf: 'flex-end' }} size="small">Forgot Password</Button>
              <Button type="submit" variant="contained" size="large" disabled={busy}>Sign In</Button>
            </Stack>
            : <Stack component="form" spacing={1.75} onSubmit={submitSignUp} noValidate>
              <TextField name="name" label="Name" defaultValue={draft.name} autoComplete="name" required disabled={busy}
                {...inputError('name')} slotProps={{ htmlInput: { maxLength: 50 } }} />
              <TextField name="email" label="Email Address" defaultValue={draft.email} type="email" autoComplete="email" required
                disabled={busy} {...inputError('email')} slotProps={{ htmlInput: { maxLength: 100 } }} />
              <TextField name="phone" label="Mobile Number" defaultValue={draft.phone} type="tel" autoComplete="tel-national" required
                disabled={busy} {...inputError('phone')} slotProps={{ htmlInput: { maxLength: 26 } }} />
              {organizer && <TextField name="description" label="Description" defaultValue={draft.description} multiline minRows={3} required
                disabled={busy} error={Boolean(fieldErrors.description)}
                helperText={fieldErrors.description || 'Tell us about your organization and the types of events you want to organize.'}
                slotProps={{ htmlInput: { maxLength: 1200 } }} />}
              <Typography variant="body2" role="status" color="text.secondary">
                {!provider ? 'Checking email delivery…' : hasDelivery ?
                  'We will send a verification code to your email address.' : deliveryUnavailable}
              </Typography>
              <Button type="submit" variant="contained" size="large" disabled={busy || !hasDelivery}>Continue</Button>
              {provider?.challenge && <Button disabled={busy} onClick={() => void work(async () => {
                const latest = await verification(context, 'registration');
                setProvider(latest);
                if (latest.challenge) setChallenge('registration', latest.challenge);
                else notify({ severity: 'info', message: 'Start a new registration to continue.' });
              })}>Resume Sign Up</Button>}
              <Typography variant="caption" color="text.secondary" sx={{ '& a': { color: 'primary.main' } }}>
                <Link href="/terms-of-service" onClick={onClose}>Terms of Service</Link> and{' '}
                <Link href="/privacy-policy" onClick={onClose}>Privacy Policy</Link>
              </Typography>
            </Stack>}
        </Box>
      </>}
      {screen.name === 'recovery' && <Stack component="form" spacing={2} onSubmit={submitRecovery} noValidate>
        <Typography variant="body2" color="text.secondary">
          Enter your registered email address or mobile number. We will send a recovery code to your verified email address.
        </Typography>
        <IdentifierField method={method} onMethodChange={updateMethod} disabled={busy} error={fieldErrors.identifier} email={initialEmail} />
        <Button type="submit" variant="contained" size="large" disabled={busy}>Request Recovery Code</Button>
        <Button onClick={() => showCredentials('signin')} disabled={busy} size="small">Back to Sign In</Button>
      </Stack>}
      {screen.name === 'challenge' && (screen.challenge.step === 'otp' ?
        <OtpForm key={screen.flow + screen.challenge.resendAt} challenge={screen.challenge} flow={screen.flow}
          busy={busy} onChangeDestination={() => editDestination(screen.flow)}
          onVerify={code => void work(async () => {
            const next = await verifyOtp(context, screen.flow, code);
            if (next.step === 'account') showExisting(next.account);
            else {
              setChallenge(screen.flow, next);
              notify({ severity: 'success', message: 'Email verified successfully.' });
            }
          })}
          onResend={() => void work(async () => {
            setChallenge(screen.flow, await resendOtp(context, screen.flow));
            notify(screen.flow === 'registration' ? { severity: 'success', message: 'A new email code was sent.' }
              : { severity: 'info', message: 'If eligible, check the verified email for a new code.' });
          })} />
        : <Stack component="form" spacing={2} onSubmit={submitPassword} noValidate>
          <PasswordField name="password" label={screen.flow === 'recovery' ? 'New Password' : 'Password'} disabled={busy} error={fieldErrors.password} />
          <PasswordField name="confirmPassword" label="Confirm Password" disabled={busy} error={fieldErrors.confirmPassword} />
          <Button type="submit" variant="contained" size="large" disabled={busy}>Save Password</Button>
        </Stack>)}
      {screen.name === 'challenge' && screen.flow === 'registration' && screen.challenge.step === 'otp' &&
        <Stack sx={{ mt: 2 }} spacing={0.4}>
          <Typography variant="body2" color="text.secondary">Already have an account?</Typography>
          <Stack direction="row" spacing={0.5}>
            {accountActions().map(({ label, run }) => <Button key={label} size="small" disabled={busy} onClick={run}>{label}</Button>)}
          </Stack>
        </Stack>}
      {screen.name === 'existing' && <Stack spacing={2}>
        <Typography color="text.secondary">{accountMessage(screen.account)}</Typography>
        <Stack direction="row" spacing={1}>
          {accountActions(screen.account).map(({ label, run }, index) => <Button key={label} onClick={run}
            variant={index === 0 ? 'contained' : 'outlined'}>{label}</Button>)}
        </Stack>
      </Stack>}
      {screen.name === 'pending' && <Stack spacing={2} sx={{ alignItems: 'flex-start' }}>
        <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
          <SvgIcon color="primary"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-1.5 14.1-4-4 1.4-1.4 2.6 2.6 5.6-5.6 1.4 1.4z" /></SvgIcon>
          <Chip size="small" label="Pending Approval" color="warning" variant="outlined" />
        </Stack>
        <Typography sx={{ fontWeight: 700 }}>{pendingCopy[screen.source][0]}</Typography>
        <Typography color="text.secondary">{pendingCopy[screen.source][1]}</Typography>
        <Button fullWidth variant="contained" onClick={onClose}>Return to Website</Button>
      </Stack>}
      {busy && <Stack direction="row" spacing={1.25} role="status" sx={{ alignItems: 'center', mt: 1.5 }}>
        <CircularProgress size={16} /><Typography variant="body2">Working…</Typography>
      </Stack>}
    </DialogContent>
  </Dialog>;
}
