"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';

export default function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const from = searchParams.get('from') ?? '/dashboard';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email.trim() || !password.trim()) {
      setError('Please enter your email and password.');
      return;
    }
    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), password }),
      });
      if (!res.ok) {
        const data = await res.json();
        setError(data.error ?? 'Login failed. Please try again.');
        return;
      }
      router.push(from);
      router.refresh();
    } catch {
      setError('Network error. Please check your connection.');
    } finally {
      setLoading(false);
    }
  };

  const fillDemo = () => {
    setEmail('founder@fitai.com');
    setPassword('demo1234');
    setError('');
  };

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', position: 'relative',
      background: `
        radial-gradient(ellipse 70% 60% at 30% -10%, rgba(99,102,241,0.16), transparent),
        radial-gradient(ellipse 50% 40% at 85% 80%, rgba(139,92,246,0.08), transparent),
        var(--bg-base)
      `,
    }}>
      {/* Left panel */}
      <div style={{
        width: '480px', flexShrink: 0,
        background: 'linear-gradient(160deg, rgba(99,102,241,0.10) 0%, rgba(3,5,10,0.95) 100%)',
        borderRight: '1px solid var(--border-subtle)',
        padding: '48px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
      }}>
        <div>
          <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '12px', marginBottom: '64px' }}>
            <div style={{
              width: '42px', height: '42px', borderRadius: '13px',
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 4px 20px rgba(99,102,241,0.40)',
            }}>
              <span className="material-symbols-outlined" style={{ color: 'white', fontSize: '22px', fontVariationSettings: "'FILL' 1" }}>network_intelligence</span>
            </div>
            <span style={{ fontSize: '15px', fontWeight: '700', color: 'var(--text-primary)', fontFamily: "'Space Grotesk', sans-serif" }}>
              Founder Boardroom AI
            </span>
          </Link>

          <h2 style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: '36px', fontWeight: '800', color: 'var(--text-primary)',
            letterSpacing: '-0.03em', lineHeight: '1.2', marginBottom: '16px',
          }}>
            Your board.<br />Your memory.<br />
            <span style={{ background: 'linear-gradient(135deg, #818cf8, #c084fc)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              Your edge.
            </span>
          </h2>

          <p style={{ fontSize: '15px', color: 'var(--text-secondary)', lineHeight: '1.75', maxWidth: '340px' }}>
            Sign in to enter the boardroom and access your startup's full strategic memory.
          </p>
        </div>

        <div>
          <div style={{ padding: '24px', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-subtle)', borderRadius: '18px', marginBottom: '24px' }}>
            <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: '1.75', fontStyle: 'italic', marginBottom: '16px' }}>
              "The board cited a pricing decision I had completely forgotten. That citation saved us from a very expensive mistake."
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'rgba(99,102,241,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: '700', color: '#818cf8', fontFamily: "'Space Grotesk', sans-serif" }}>AA</div>
              <div>
                <p style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-primary)' }}>Arjun Anand</p>
                <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Founder, StackForge</p>
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '12px' }}>
            {[{ val: '500+', label: 'Decisions tracked' }, { val: '3×', label: 'Faster board sync' }, { val: '100%', label: 'Memory accuracy' }].map((s) => (
              <div key={s.label} style={{ flex: 1, textAlign: 'center', padding: '14px', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-subtle)', borderRadius: '12px' }}>
                <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '20px', fontWeight: '800', color: 'var(--text-accent)', marginBottom: '3px' }}>{s.val}</p>
                <p style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: '500' }}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right panel — form */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '48px' }}>
        <div style={{
          width: '100%', maxWidth: '420px',
          opacity: mounted ? 1 : 0,
          transform: mounted ? 'translateY(0)' : 'translateY(12px)',
          transition: 'opacity 0.4s ease, transform 0.4s ease',
        }}>
          <div style={{ marginBottom: '40px' }}>
            <h1 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '28px', fontWeight: '800', color: 'var(--text-primary)', letterSpacing: '-0.02em', marginBottom: '8px' }}>
              Welcome back
            </h1>
            <p style={{ fontSize: '15px', color: 'var(--text-secondary)' }}>
              Sign in to access your strategic command center.
            </p>
          </div>

          {/* Demo hint */}
          <div style={{
            padding: '14px 16px', borderRadius: '14px', marginBottom: '28px',
            background: 'rgba(99,102,241,0.08)', border: '1px solid rgba(99,102,241,0.20)',
            display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px',
          }}>
            <div>
              <p style={{ fontSize: '12px', fontWeight: '600', color: '#818cf8', marginBottom: '2px' }}>Demo Mode</p>
              <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Any email + any password works for the demo.</p>
            </div>
            <button onClick={fillDemo} style={{
              padding: '7px 14px', borderRadius: '9px', flexShrink: 0,
              background: 'rgba(99,102,241,0.15)', border: '1px solid rgba(99,102,241,0.30)',
              color: '#818cf8', fontSize: '12px', fontWeight: '600', cursor: 'pointer', transition: 'all 0.2s ease',
            }}>
              Fill demo
            </button>
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {/* Email */}
            <div>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: 'var(--text-secondary)', marginBottom: '8px' }}>Email address</label>
              <div style={{
                display: 'flex', alignItems: 'center', gap: '10px',
                background: 'var(--bg-card)', border: `1px solid ${error ? 'rgba(244,63,94,0.35)' : 'var(--border-default)'}`,
                borderRadius: '13px', padding: '13px 16px', transition: 'border-color 0.2s ease',
              }}>
                <span className="material-symbols-outlined" style={{ color: 'var(--text-muted)', fontSize: '18px' }}>mail</span>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="founder@company.com" required autoComplete="email"
                  style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', color: 'var(--text-primary)', fontSize: '14px' }} />
              </div>
            </div>

            {/* Password */}
            <div>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: 'var(--text-secondary)', marginBottom: '8px' }}>Password</label>
              <div style={{
                display: 'flex', alignItems: 'center', gap: '10px',
                background: 'var(--bg-card)', border: `1px solid ${error ? 'rgba(244,63,94,0.35)' : 'var(--border-default)'}`,
                borderRadius: '13px', padding: '13px 16px', transition: 'border-color 0.2s ease',
              }}>
                <span className="material-symbols-outlined" style={{ color: 'var(--text-muted)', fontSize: '18px' }}>lock</span>
                <input type={showPassword ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" required autoComplete="current-password"
                  style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', color: 'var(--text-primary)', fontSize: '14px' }} />
                <button type="button" onClick={() => setShowPassword((v) => !v)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, color: 'var(--text-muted)', display: 'flex', alignItems: 'center' }}>
                  <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>{showPassword ? 'visibility_off' : 'visibility'}</span>
                </button>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '12px 14px', borderRadius: '11px', background: 'rgba(244,63,94,0.08)', border: '1px solid rgba(244,63,94,0.25)' }}>
                <span className="material-symbols-outlined" style={{ color: '#f43f5e', fontSize: '16px', fontVariationSettings: "'FILL' 1" }}>error</span>
                <p style={{ fontSize: '13px', color: '#fda4af' }}>{error}</p>
              </div>
            )}

            {/* Submit */}
            <button type="submit" disabled={loading} style={{
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
              background: loading ? 'rgba(99,102,241,0.5)' : 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              color: 'white', padding: '14px', borderRadius: '13px', border: 'none',
              fontSize: '15px', fontWeight: '700', cursor: loading ? 'not-allowed' : 'pointer',
              boxShadow: loading ? 'none' : '0 4px 24px rgba(99,102,241,0.40)',
              transition: 'all 0.2s ease', marginTop: '4px',
              fontFamily: "'Space Grotesk', sans-serif", letterSpacing: '-0.01em',
            }}>
              {loading ? (
                <>
                  <div style={{ width: '16px', height: '16px', borderRadius: '50%', border: '2px solid rgba(255,255,255,0.4)', borderTopColor: 'white', animation: 'spin 0.8s linear infinite' }} />
                  Signing in…
                </>
              ) : (
                <>
                  Enter the Boardroom
                  <span className="material-symbols-outlined" style={{ fontSize: '18px', fontVariationSettings: "'FILL' 1" }}>arrow_forward</span>
                </>
              )}
            </button>
          </form>

          <p style={{ textAlign: 'center', fontSize: '13px', color: 'var(--text-muted)', marginTop: '24px' }}>
            Not a member yet?{' '}
            <Link href="/" style={{ color: 'var(--text-accent)', fontWeight: '600' }}>Learn more on the homepage</Link>
          </p>
        </div>
      </div>

      <style jsx global>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
