'use client';

import React, { useCallback, useState } from 'react';
import { signIn, useSession } from 'next-auth/react';
import { Loader2, Lock } from 'lucide-react';

import { Button } from '@/components/ui/button';

/** Exam practice needs a login. While the session loads, both `signedIn` and `signedOut` are false. */
export function useLogin() {
  const { status } = useSession();
  const [leaving, setLeaving] = useState(false);

  const login = useCallback(() => {
    setLeaving(true);
    signIn('google', { callbackUrl: window.location.href }).catch(() => setLeaving(false));
  }, []);

  return {
    signedIn: status === 'authenticated',
    signedOut: status === 'unauthenticated',
    leaving,
    login,
  };
}

/** Says why the practice below is locked. Shows nothing to a signed-in visitor. */
export function LoginNote({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const { signedOut, leaving, login } = useLogin();
  if (!signedOut) return null;

  return (
    <div className={`flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-card px-4 py-3 ${className}`}>
      <p className="flex min-w-0 items-center gap-2 text-sm">
        <Lock className="size-4 shrink-0 text-muted-foreground" strokeWidth={1.75} />
        {children}
      </p>
      <Button size="sm" className="ml-auto gap-2" disabled={leaving} onClick={login}>
        {leaving && <Loader2 className="size-4 animate-spin" />}
        Sign in
      </Button>
    </div>
  );
}
