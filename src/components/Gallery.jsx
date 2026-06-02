import React from 'react'

const CELLS = [
  { wide: true, icon: 'ti-photo', label: 'Главна снимка' },
  { icon: 'ti-armchair', label: 'Интериор' },
  { icon: 'ti-flame', label: 'Скара' },
  { icon: 'ti-tools-kitchen-2', label: 'Ястия' },
  { icon: 'ti-salad', label: 'Салати' },
]

export function Gallery() {
  return (
    <section id="gallery" style={{ background: 'var(--dark)', padding: '5rem 2rem', borderBottom: '1px solid var(--border)' }}>
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <p style={{ fontFamily: 'var(--font-ui)', fontSize: 10, letterSpacing: 5, textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '.6rem' }}>Атмосфера</p>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 34, fontWeight: 300, color: '#fff', letterSpacing: 2, marginBottom: '.9rem' }}>Галерия</h2>
        <div style={{ width: 40, height: 1, background: 'var(--gold)', margin: '0 auto' }} />
      </div>
      <div style={{
        maxWidth: 680, margin: '0 auto',
        display: 'grid', gridTemplateColumns: '1fr 1fr 1fr',
        gridTemplateRows: 'auto auto', gap: 3,
      }}>
        {CELLS.map(({ wide, icon, label }, i) => (
          <div key={i} style={{
            background: 'var(--dark3)', border: '1px solid var(--border)',
            gridColumn: wide ? 'span 2' : undefined,
            aspectRatio: wide ? '8/3' : '4/3',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
              <i className={`ti ${icon}`} aria-hidden="true" style={{ fontSize: 20, color: 'rgba(245,166,35,.25)' }} />
              <span style={{ fontFamily: 'var(--font-ui)', fontSize: 9, letterSpacing: 2, textTransform: 'uppercase', color: 'rgba(255,255,255,.12)' }}>{label}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
