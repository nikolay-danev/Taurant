import React from 'react'

const s = {
  nav: {
    background: 'rgba(12,12,12,0.97)',
    borderBottom: '1px solid var(--border)',
    padding: '0 2.5rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 68,
    position: 'sticky',
    top: 0,
    zIndex: 100,
  },
  logo: {
    fontFamily: 'var(--font-display)',
    fontSize: 15,
    letterSpacing: 7,
    color: 'var(--gold)',
    textTransform: 'uppercase',
  },
  links: { display: 'flex', gap: '2.5rem' },
  link: {
    fontFamily: 'var(--font-ui)',
    fontSize: 10,
    letterSpacing: 2,
    textTransform: 'uppercase',
    color: 'var(--muted)',
    cursor: 'pointer',
    background: 'none',
    border: 'none',
    transition: 'color .2s',
  },
  cta: {
    fontFamily: 'var(--font-ui)',
    fontSize: 10,
    letterSpacing: 2,
    textTransform: 'uppercase',
    background: 'transparent',
    border: '1px solid var(--gold)',
    color: 'var(--gold)',
    padding: '8px 20px',
    cursor: 'pointer',
    transition: 'all .2s',
  },
}

export function Nav() {
  const go = id => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <nav style={s.nav}>
      <span style={s.logo}>Taurant</span>
      <div style={s.links}>
        {[['menu','Меню'],['gallery','Галерия'],['contact','Контакти']].map(([id, label]) => (
          <button key={id} style={s.link} onClick={() => go(id)}
            onMouseEnter={e => e.target.style.color='var(--gold)'}
            onMouseLeave={e => e.target.style.color='var(--muted)'}>
            {label}
          </button>
        ))}
      </div>
      <button style={s.cta} onClick={() => go('contact')}
        onMouseEnter={e => { e.target.style.background='var(--gold)'; e.target.style.color='#000' }}
        onMouseLeave={e => { e.target.style.background='transparent'; e.target.style.color='var(--gold)' }}>
        Резервация
      </button>
    </nav>
  )
}
