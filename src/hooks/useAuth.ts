import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useSession } from './useSupabase';

export function useAuth() {
  const { session, loading } = useSession();
  const [signingIn, setSigningIn] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function signIn(email: string, password: string) {
    setSigningIn(true);
    setError(null);
    const { error: err } = await supabase.auth.signInWithPassword({ email, password });
    setSigningIn(false);
    if (err) {
      setError(translateAuthError(err.message));
      return false;
    }
    return true;
  }

  async function signOut() {
    await supabase.auth.signOut();
  }

  return {
    session,
    isAuthenticated: !!session,
    loading,
    signingIn,
    error,
    signIn,
    signOut,
    clearError: () => setError(null),
  };
}

function translateAuthError(message: string): string {
  const m = message.toLowerCase();
  if (m.includes('invalid login') || m.includes('invalid credentials')) {
    return 'אימייל או סיסמה שגויים';
  }
  if (m.includes('email not confirmed')) {
    return 'יש לאמת את כתובת האימייל';
  }
  if (m.includes('rate limit')) {
    return 'יותר מדי ניסיונות. נסה שוב בעוד מספר דקות';
  }
  return 'התחברות נכשלה. נסה שוב';
}
