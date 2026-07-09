'use client';

import { Suspense, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { supabase } from '@/lib/supabase/client';

const C = { navy: '#1B2E5E', green: '#3DAF4B', blue: '#5BB8D4', gray: '#F0F4F8', dark: '#0D1B3E' };
const LOGO = 'https://media.base44.com/images/public/69c09ccee411c2a95fdb9709/7310823eb_dda7d6dd-5088-4990-a625-2e74ae560fa0.jpeg';

function LoginForm() {
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get('redirect') || '/Home';

  const [mode, setMode] = useState('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    setLoading(true);
    try {
      if (mode === 'signin') {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        window.location.href = redirectTo;
      } else {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: { data: { full_name: fullName } },
        });
        if (error) throw error;
        setMessage('Account created! Check your email to confirm, then sign in.');
        setMode('signin');
      }
    } catch (err) {
      setError(err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: `linear-gradient(135deg,${C.dark},${C.navy})`, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
      <div style={{ background: '#fff', borderRadius: 20, padding: '48px 40px', width: 380, boxShadow: '0 20px 60px rgba(0,0,0,0.3)' }}>
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <img src={LOGO} alt="Cyto-Link" style={{ height: 64, borderRadius: 10, marginBottom: 16, objectFit: 'cover' }} />
          <div style={{ fontWeight: 900, color: C.navy, fontSize: 20 }}>CYTO-LINK LTD.</div>
          <div style={{ color: '#888', fontSize: 13, marginTop: 4 }}>{mode === 'signin' ? 'Sign in to continue' : 'Create your account'}</div>
        </div>

        <form onSubmit={handleSubmit}>
          {mode === 'signup' && (
            <div style={{ marginBottom: 14 }}>
              <input
                type="text" placeholder="Full name" value={fullName} required
                onChange={(e) => setFullName(e.target.value)}
                style={{ width: '100%', padding: '12px 14px', borderRadius: 10, border: '1px solid #ddd', fontSize: 14, boxSizing: 'border-box' }}
              />
            </div>
          )}
          <div style={{ marginBottom: 14 }}>
            <input
              type="email" placeholder="Email" value={email} required
              onChange={(e) => setEmail(e.target.value)}
              style={{ width: '100%', padding: '12px 14px', borderRadius: 10, border: '1px solid #ddd', fontSize: 14, boxSizing: 'border-box' }}
            />
          </div>
          <div style={{ marginBottom: 18 }}>
            <input
              type="password" placeholder="Password" value={password} required minLength={6}
              onChange={(e) => setPassword(e.target.value)}
              style={{ width: '100%', padding: '12px 14px', borderRadius: 10, border: '1px solid #ddd', fontSize: 14, boxSizing: 'border-box' }}
            />
          </div>

          {error && <div style={{ color: '#E74C3C', fontSize: 13, marginBottom: 12 }}>{error}</div>}
          {message && <div style={{ color: C.green, fontSize: 13, marginBottom: 12 }}>{message}</div>}

          <button type="submit" disabled={loading}
            style={{ width: '100%', background: C.navy, color: '#fff', padding: 14, borderRadius: 10, border: 'none', fontWeight: 800, fontSize: 15, cursor: 'pointer' }}>
            {loading ? 'Please wait...' : mode === 'signin' ? '🔐 Sign In' : 'Create Account'}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: 16, fontSize: 13, color: '#888' }}>
          {mode === 'signin' ? (
            <>Don&apos;t have an account?{' '}
              <button onClick={() => setMode('signup')} style={{ color: C.green, fontWeight: 700, background: 'none', border: 'none', cursor: 'pointer' }}>Sign up</button>
            </>
          ) : (
            <>Already have an account?{' '}
              <button onClick={() => setMode('signin')} style={{ color: C.green, fontWeight: 700, background: 'none', border: 'none', cursor: 'pointer' }}>Sign in</button>
            </>
          )}
        </div>

        <div style={{ textAlign: 'center', marginTop: 14 }}>
          <a href="/Home" style={{ color: '#aaa', fontSize: 12 }}>← Back to Home</a>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginForm />
    </Suspense>
  );
}
