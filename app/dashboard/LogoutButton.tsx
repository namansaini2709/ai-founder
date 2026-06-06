"use client";

import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function LogoutButton() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleLogout = async () => {
    setLoading(true);
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      router.push('/');
      router.refresh();
    } catch {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleLogout}
      disabled={loading}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: '6px',
        padding: '8px 14px', borderRadius: '10px', border: '1px solid var(--border-default)',
        background: 'transparent', color: 'var(--text-muted)', fontSize: '13px', fontWeight: '500',
        cursor: loading ? 'not-allowed' : 'pointer', transition: 'all 0.2s ease',
        opacity: loading ? 0.6 : 1,
      }}
      onMouseEnter={(e) => {
        if (!loading) {
          (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(244,63,94,0.35)';
          (e.currentTarget as HTMLButtonElement).style.color = '#f43f5e';
        }
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--border-default)';
        (e.currentTarget as HTMLButtonElement).style.color = 'var(--text-muted)';
      }}
    >
      <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>logout</span>
      {loading ? 'Signing out…' : 'Sign out'}
    </button>
  );
}
