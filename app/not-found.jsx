'use client';

const C = { navy: '#1B2E5E', green: '#3DAF4B', gray: '#F0F4F8' };

export default function NotFound() {
  return (
    <div style={{ minHeight: '100vh', background: C.gray, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
      <div style={{ background: '#fff', borderRadius: 16, padding: '48px 40px', textAlign: 'center', maxWidth: 400 }}>
        <div style={{ fontSize: 48, marginBottom: 12 }}>🧭</div>
        <div style={{ fontWeight: 900, color: C.navy, fontSize: 22, marginBottom: 8 }}>Page Not Found</div>
        <div style={{ color: '#888', fontSize: 14, marginBottom: 24 }}>The page you're looking for doesn't exist.</div>
        <a href="/Home" style={{ display: 'inline-block', background: C.navy, color: '#fff', padding: '10px 24px', borderRadius: 8, textDecoration: 'none', fontWeight: 700 }}>
          Go Home
        </a>
      </div>
    </div>
  );
}
