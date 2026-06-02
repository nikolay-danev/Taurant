import React from 'react'

const ITEMS = [
  { icon: 'ti-flame',         label: 'Автентична скара' },
  { icon: 'ti-users',         label: 'Семейна атмосфера' },
  { icon: 'ti-leaf',          label: 'Свежи продукти' },
  { icon: 'ti-wine',          label: 'Богато барче' },
]

export function Badges() {
  return (
    <div style={{
      display: 'flex', justifyContent: 'center',
      borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)',
      background: 'var(--dark2)',
    }}>
      {ITEMS.map(({ icon, label }, i) => (
        <div key={i} style={{
          padding: '1.5rem 2.5rem', textAlign: 'center',
          borderRight: i < ITEMS.length - 1 ? '1px solid var(--border)' : 'none',
        }}>
          <i className={`ti ${icon}`} aria-hidden="true" style={{ fontSize: 18, color: 'var(--gold)', display: 'block', marginBottom: '.5rem' }} />
          <span style={{ fontFamily: 'var(--font-ui)', fontSize: 10, letterSpacing: 2, textTransform: 'uppercase', color: 'var(--muted)' }}>
            {label}
          </span>
        </div>
      ))}
    </div>
  )
}
