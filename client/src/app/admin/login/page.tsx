'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Lock, Sparkles } from 'lucide-react';
import { api } from '@/lib/api';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { token } = await api.login(email, password);
      localStorage.setItem('academy_admin_token', token);
      router.push('/admin');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-stage-bg bg-spotlight-radial px-4">
      <div className="w-full max-w-md rounded-2xl border border-stage-border bg-stage-surface/90 backdrop-blur-xl p-8 shadow-2xl">
        <div className="flex items-center gap-2 text-stage-gold mb-2">
          <Sparkles className="w-5 h-5" />
          <span className="text-xs uppercase tracking-widest font-semibold">Academy Studio CMS</span>
        </div>
        <h1 className="font-display text-2xl font-bold text-stage-ivory mb-6">Admin Sign In</h1>

        {error && (
          <div className="mb-4 rounded-lg bg-rose-500/15 border border-rose-500/40 px-3 py-2 text-xs text-rose-300">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="admin-email" className="block text-xs text-stage-muted mb-1">
              Email Address
            </label>
            <input
              id="admin-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@aarohandance.com"
              className="w-full rounded-lg bg-stage-bg border border-white/15 px-3.5 py-2.5 text-sm text-stage-ivory focus:border-stage-gold focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="admin-password" className="block text-xs text-stage-muted mb-1">
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-lg bg-stage-bg border border-white/15 px-3.5 py-2.5 text-sm text-stage-ivory focus:border-stage-gold focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-stage-gold px-4 py-2.5 text-sm font-semibold text-stage-bg hover:bg-stage-gold-light transition disabled:opacity-50"
          >
            <Lock className="w-4 h-4" />
            {loading ? 'Signing in...' : 'Sign In to Dashboard'}
          </button>
        </form>

        <div className="mt-6 text-center">
          <Link href="/" className="text-xs text-stage-muted hover:text-stage-gold transition">
            ← Back to Public Website
          </Link>
        </div>
      </div>
    </main>
  );
}
