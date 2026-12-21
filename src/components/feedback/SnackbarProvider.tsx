'use client';

import { Alert, Button, Snackbar, Stack, type AlertColor } from '@mui/material';
import { createContext, useCallback, useContext, useState, type ReactNode } from 'react';

interface Notification {
  message: string;
  severity: AlertColor;
  actions?: { label: string; run: () => void }[];
}

const SnackbarContext = createContext<((notification: Notification) => void) | null>(null);

export function SnackbarProvider({ children }: { children: ReactNode }) {
  const [notification, setNotification] = useState<Notification | null>(null);
  const notify = useCallback((next: Notification) => {
    setNotification(previous => previous?.message === next.message && previous.severity === next.severity ?
      { ...previous, actions: next.actions } : next);
  }, []);
  const close = () => setNotification(null);

  return <SnackbarContext.Provider value={notify}>
    {children}
    <Snackbar key={notification?.message} open={Boolean(notification)} anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      autoHideDuration={notification?.actions ? 10000 : 5500} onClose={(_event, reason) => { if (reason !== 'clickaway') close(); }}
      sx={{ top: { xs: 8, sm: 16 }, zIndex: theme => theme.zIndex.snackbar, maxWidth: { sm: 465 } }}>
      {notification ? <Alert severity={notification.severity} onClose={close} closeText="Close notification"
        sx={{ width: '100%', border: 1, borderColor: 'divider', boxShadow: 4, '& .MuiAlert-message': { minWidth: 0 } }}>
        {notification.message}
        {notification.actions && <Stack direction="row" sx={{ mt: 0.5, flexWrap: 'wrap', columnGap: 0.5 }}>
          {notification.actions.map(({ label, run }) => <Button key={label} size="small" color="inherit"
            onClick={() => { close(); run(); }}>{label}</Button>)}
        </Stack>}
      </Alert> : undefined}
    </Snackbar>
  </SnackbarContext.Provider>;
}

export function useSnackbar() {
  const notify = useContext(SnackbarContext);
  if (!notify) throw new Error('Snackbar provider is unavailable.');
  return notify;
}
