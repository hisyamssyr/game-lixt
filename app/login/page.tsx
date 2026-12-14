'use client';

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { toast } from 'sonner';
import { Gamepad2, Loader2 } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error('Please enter both email and password');
      return;
    }

    setIsLoading(true);
    try {
      const result = await signIn('credentials', {
        redirect: false,
        email,
        password,
      });

      if (result?.error) {
        toast.error(result.error || 'Invalid email or password');
      } else {
        toast.success('Logged in successfully!');
        router.push('/');
        router.refresh();
      }
    } catch (err) {
      toast.error('An error occurred during login');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{ minHeight: 'calc(100vh - 64px)', background: 'var(--gl-bg-base)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 24px' }}>
      <div style={{ background: 'var(--gl-bg-surface)', border: '1px solid var(--gl-border)', borderRadius: 16, padding: 36, width: '100%', maxWidth: 420, boxShadow: '0 20px 40px rgba(0,0,0,0.4)' }}>
        <div style={{ textAlign: 'center', marginBottom: 28 }}>
          <div style={{ width: 48, height: 48, borderRadius: 12, background: 'linear-gradient(135deg, #6C63FF, #3B82F6)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
            <Gamepad2 size={24} color="#fff" />
          </div>
          <h1 style={{ margin: '0 0 8px', fontFamily: 'Space Grotesk, sans-serif', fontSize: '1.8rem', color: '#F0F0F5' }}>Welcome Back</h1>
          <p style={{ margin: 0, color: '#8888A0', fontSize: '0.9rem' }}>Log in to your GameLixt account</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: 20 }}>
            <label htmlFor="login-email" style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#F0F0F5', marginBottom: 8 }}>Email Address</label>
            <input
              id="login-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
              aria-label="Email Address"
              style={{ width: '100%', padding: '12px 16px', background: 'var(--gl-bg-base)', border: '1px solid var(--gl-border)', borderRadius: 8, color: '#F0F0F5', fontSize: '0.95rem', outline: 'none', boxSizing: 'border-box' }}
            />
          </div>

          <div style={{ marginBottom: 24 }}>
            <label htmlFor="login-password" style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#F0F0F5', marginBottom: 8 }}>Password</label>
            <input
              id="login-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              aria-label="Password"
              style={{ width: '100%', padding: '12px 16px', background: 'var(--gl-bg-base)', border: '1px solid var(--gl-border)', borderRadius: 8, color: '#F0F0F5', fontSize: '0.95rem', outline: 'none', boxSizing: 'border-box' }}
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            aria-label="Log In"
            style={{ width: '100%', padding: '12px 16px', background: '#5848E5', color: '#fff', border: 'none', borderRadius: 8, fontWeight: 700, fontSize: '0.95rem', cursor: isLoading ? 'not-allowed' : 'pointer', opacity: isLoading ? 0.7 : 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, boxShadow: '0 4px 16px rgba(88, 72, 229, 0.3)' }}
          >
            {isLoading && <Loader2 size={18} style={{ animation: 'glSpin 1s linear infinite' }} />}
            Log In
          </button>
        </form>

        <p style={{ marginTop: 24, textAlign: 'center', fontSize: '0.9rem', color: '#8888A0', margin: '24px 0 0' }}>
          Don't have an account?{' '}
          <Link href="/register" style={{ color: '#958DFF', fontWeight: 600, textDecoration: 'none' }}>
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}
