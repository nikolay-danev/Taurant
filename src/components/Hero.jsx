import React from 'react'

export function Hero() {
  const go = id => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section style={{
      background: 'var(--dark)',
      minHeight: 520,
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      textAlign: 'center', padding: '5rem 2rem',
      borderBottom: '1px solid var(--border)',
    }}>
      <p style={{ fontFamily: 'var(--font-ui)', fontSize: 10, letterSpacing: 6, textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '2rem' }}>
        Добре дошли в
      </p>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 78, fontWeight: 300, color: '#fff', letterSpacing: 14, lineHeight: 1, marginBottom: '1.25rem' }}>
        TAURANT
      </h1>
      <div style={{ width: 48, height: 1, background: 'var(--gold)', margin: '0 auto 1.25rem' }} />
      <p style={{ fontFamily: 'var(--font-ui)', fontSize: 10, letterSpacing: 4, textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '3rem' }}>
       Българска кухня · Семейна атмосфера
      </p>
      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
        <button onClick={() => go('contact')} style={{
          fontFamily: 'var(--font-ui)', fontSize: 10, letterSpacing: 2,
          textTransform: 'uppercase', background: 'var(--gold)', color: '#000',
          border: 'none', padding: '14px 32px', cursor: 'pointer',
        }}>
          Резервирай маса
        </button>
        <button onClick={() => go('menu')} style={{
          fontFamily: 'var(--font-ui)', fontSize: 10, letterSpacing: 2,
          textTransform: 'uppercase', background: 'transparent', color: 'var(--text)',
          border: '1px solid rgba(255,255,255,.2)', padding: '14px 32px', cursor: 'pointer',
        }}>
          Разгледай менюто
        </button>
      </div>
    </section>
  )
}
