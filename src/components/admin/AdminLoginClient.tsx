'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Loader2, ArrowLeft } from 'lucide-react';

export function AdminLoginClient({ initialized }: { initialized: boolean }) {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: initialized ? 'login' : 'setup',
          email,
          password,
          fullName: initialized ? undefined : fullName,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Authentication failed');
        setLoading(false);
        return;
      }
      router.push('/admin/');
      router.refresh();
    } catch {
      setError('Network error. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#DCE0D9] text-[#222222] flex flex-col justify-center items-center px-4 py-12">
      <div className="w-full max-w-md rounded-sm border border-[#494331]/20 bg-[#EAECE7] p-8 shadow-sm">
        <div className="flex items-center gap-4 mb-6">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/brand/monogram-dark.png"
            alt="Hindustan Saw Mill & Wood Industries"
            className="h-12 w-auto object-contain shrink-0"
          />
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#878472]">
              Admin Portal
            </p>
            <h1 className="font-display text-2xl text-[#494331]">
              {initialized ? 'Administrator Sign In' : 'Create Initial Admin Account'}
            </h1>
          </div>
        </div>

        {!initialized && (
          <p className="mb-5 rounded-sm border border-[#494331]/20 bg-[#DCE0D9] p-3 text-xs text-[#494331] leading-relaxed">
            First-time setup: create your secure administrator account. Public registration will be
            permanently disabled once this account is created.
          </p>
        )}

        {error && (
          <div className="mb-4 rounded-sm border border-red-800/30 bg-red-50 p-3 text-xs text-red-900">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {!initialized && (
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#494331] mb-1">
                Full Name
              </label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Owner / Administrator Name"
                className="w-full rounded-sm border border-[#494331]/25 bg-[#DCE0D9]/60 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#494331]"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#494331] mb-1">
              Email Address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@hindustansawmill.in"
              className="w-full rounded-sm border border-[#494331]/25 bg-[#DCE0D9]/60 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#494331]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#494331] mb-1">
              Password (min. 8 characters)
            </label>
            <input
              type="password"
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-sm border border-[#494331]/25 bg-[#DCE0D9]/60 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#494331]"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#494331] text-[#DCE0D9] py-3 text-xs font-semibold uppercase tracking-[0.18em] hover:bg-[#222222] disabled:opacity-60 transition"
          >
            {loading && <Loader2 className="h-4 w-4 animate-spin" />}
            {initialized ? 'Sign In to Dashboard' : 'Create Admin & Enter'}
          </button>
        </form>

        <div className="mt-6 pt-5 border-t border-[#494331]/15 text-center">
          <Link
            href="/timber-suppliers-mysuru/"
            className="inline-flex items-center gap-1.5 text-xs text-[#494331] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Return to Public Website
          </Link>
        </div>
      </div>
    </div>
  );
}
