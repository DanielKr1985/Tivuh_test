import { useState, type FormEvent } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { Lock, Mail, Loader2 } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

export function AdminLoginPage() {
  const { signIn, signingIn, error, isAuthenticated, loading } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  if (!loading && isAuthenticated) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const ok = await signIn(email, password);
    if (ok) navigate('/admin/dashboard', { replace: true });
  }

  return (
    <div className="min-h-screen flex items-center justify-center container-px py-20">
      <div className="card-surface w-full max-w-md p-8 sm:p-10">
        <div className="mb-8">
          <span className="inline-block h-9 w-9 rounded-lg bg-gold-gradient mb-5" aria-hidden="true" />
          <h1 className="font-heading text-3xl text-cream">כניסה למערכת</h1>
          <p className="text-sm text-cream-muted mt-2">
            כניסה למנהל בלבד. ההרשמה נעשית מתוך פאנל Supabase.
          </p>
        </div>

        <form onSubmit={onSubmit} className="space-y-5">
          <div>
            <label htmlFor="email" className="field-label">אימייל</label>
            <div className="relative">
              <Mail className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-cream-dim" />
              <input
                id="email"
                type="email"
                required
                autoComplete="email"
                dir="ltr"
                className="field-input pr-10"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>
          <div>
            <label htmlFor="password" className="field-label">סיסמה</label>
            <div className="relative">
              <Lock className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-cream-dim" />
              <input
                id="password"
                type="password"
                required
                autoComplete="current-password"
                className="field-input pr-10"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          {error && (
            <div className="rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-2 text-sm text-red-200">
              {error}
            </div>
          )}

          <button type="submit" disabled={signingIn} className="btn-gold w-full">
            {signingIn ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
            התחבר
          </button>
        </form>
      </div>
    </div>
  );
}
