import React from 'react'

export function Footer() {
  return (
    <footer style={{
      background: 'var(--dark2)',
      borderTop: '1px solid var(--border)',
      padding: '2.5rem',
      textAlign: 'center',
    }}>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: 13, letterSpacing: 6, textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '.4rem' }}>
        Taurant
      </div>
      <div style={{ fontFamily: 'var(--font-ui)', fontSize: 10, color: 'rgba(255,255,255,.18)', letterSpacing: 1 }}>
        © 2026 · Всички права запазени
      </div>
      <div style={{ fontFamily: 'var(--font-ui)', fontSize: 10, color: 'rgba(255,255,255,.18)', letterSpacing: 1 }}>
        Създадено от <a href="https://syperweb.com" target="_blank" style={{ color: 'rgba(255,255,255,.18)' }}>SYPERWEB</a>
      </div>
    </footer>
  )
}
