import React from 'react'

export function Contact() {
  return (
    <section id="contact" style={{ background: 'var(--dark)', padding: '5rem 2rem' }}>
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <p style={{ fontFamily: 'var(--font-ui)', fontSize: 10, letterSpacing: 5, textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '.6rem' }}>Намерете ни</p>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 34, fontWeight: 300, color: '#fff', letterSpacing: 2, marginBottom: '.9rem' }}>Контакти</h2>
        <div style={{ width: 40, height: 1, background: 'var(--gold)', margin: '0 auto' }} />
      </div>

      <div style={{
        maxWidth: 680, margin: '0 auto',
        display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
        border: '1px solid var(--border)',
      }}>
        {[
          {
            icon: 'ti-map-pin',
            label: 'Адрес',
            content: <p>с. Дрен<br />ул. 12-та</p>,
          },
          {
            icon: 'ti-phone',
            label: 'Резервации',
            content: (
              <a href="tel:+359888902686" style={{ color: 'var(--gold)', textDecoration: 'none', fontFamily: 'var(--font-display)', fontSize: 18, letterSpacing: 1 }}>
                0888 902 686
              </a>
            ),
            highlight: true,
          },
          {
            icon: 'ti-clock',
            label: 'Работно време',
            content: <p>Понеделник: Затворено<br />Вторник–Петък: 7:30–22:00<br />Събота: 8:30–22:00<br />Неделя  : 8:30–14:00</p>,
          },
        ].map(({ icon, label, content, highlight }, i, arr) => (
          <div key={i} style={{
            padding: '2.5rem 1.5rem', textAlign: 'center',
            borderRight: i < arr.length - 1 ? '1px solid var(--border)' : 'none',
            background: highlight ? 'rgba(245,166,35,.03)' : 'transparent',
          }}>
            <i className={`ti ${icon}`} aria-hidden="true" style={{ fontSize: 20, color: 'var(--gold)', display: 'block', marginBottom: '1.2rem' }} />
            <h4 style={{ fontFamily: 'var(--font-ui)', fontSize: 9, letterSpacing: 3, textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '.75rem' }}>
              {label}
            </h4>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 14, color: 'var(--text)', lineHeight: 1.9 }}>
              {content}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
