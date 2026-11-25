'use client';

import { useState, type FormEvent } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { createClient } from '@/utils/supabase/client';
import { Lock, Mail, AlertCircle, Loader2 } from 'lucide-react';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const supabase = createClient();
      const { data, error: authError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (authError) {
        setError(authError.message);
        setLoading(false);
        return;
      }

      if (data.session) {
        router.push('/admin');
        router.refresh();
      }
    } catch {
      setError('An unexpected error occurred during authentication.');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg-obsidian)] flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-[rgba(23,19,38,0.85)] border border-[var(--border-violet)] rounded-xl p-8 backdrop-blur-xl">
        <div className="flex flex-col items-center text-center mb-8">
          <Image
            src="/vyron-logo-circle-dark.png"
            alt="VYRON"
            width={56}
            height={56}
            className="rounded-full mb-4 shadow-[0_0_30px_rgba(139,92,246,0.35)]"
          />
          <h1 className="text-2xl font-bold tracking-tight">VYRON Admin Console</h1>
          <p className="text-xs text-[var(--text-muted)] mt-1">
            Institutional Content & System Management
          </p>
        </div>

        {error && (
          <div className="mb-6 p-3 bg-red-500/10 border border-red-500/30 rounded-lg flex items-center gap-3 text-red-400 text-xs">
            <AlertCircle size={16} className="shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs text-[var(--text-muted)] font-medium">Email Address</label>
            <div className="relative">
              <Mail
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-dim)]"
              />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="owner@vyron.tech"
                className="w-full pl-10 pr-4 py-2.5 bg-[rgba(9,8,18,0.8)] border border-[var(--border-violet)] rounded-lg text-sm text-[var(--text-main)] outline-none focus:border-[var(--accent-violet)]"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs text-[var(--text-muted)] font-medium">Password</label>
            <div className="relative">
              <Lock
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-dim)]"
              />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full pl-10 pr-4 py-2.5 bg-[rgba(9,8,18,0.8)] border border-[var(--border-violet)] rounded-lg text-sm text-[var(--text-main)] outline-none focus:border-[var(--accent-violet)]"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="mt-4 button-link button-primary w-full py-3"
          >
            {loading ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                <span>Authenticating...</span>
              </>
            ) : (
              <span>Sign In to Admin Console</span>
            )}
          </button>
        </form>

        <p className="mt-8 text-center text-[11px] text-[var(--text-dim)]">
          Authorized personnel only. Sessions are verified via secure tokens.
        </p>
      </div>
    </div>
  );
}
