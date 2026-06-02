import React, { useState, useRef, useCallback } from 'react'
import { PAGES } from './menuData'

const BOOK_HEIGHT = 640

/* ── tiny helpers ── */
function CatLabel({ children }) {
  return (
    <div style={{
      display: 'inline-block',
      fontFamily: 'var(--font-ui)', fontSize: 9, letterSpacing: 3,
      textTransform: 'uppercase', color: '#000', background: 'var(--gold)',
      padding: '4px 12px', marginBottom: '0.9rem',
    }}>
      {children}
    </div>
  )
}

function DotLine() {
  return <div style={{ flex: 1, borderBottom: '1px dotted rgba(255,255,255,.1)', height: 1, alignSelf: 'center', minWidth: 8 }} />
}

function PhotoSlot({ itemKey, photos, onPhotoChange }) {
  const inputRef = useRef()
  const src = photos[itemKey]
  return (
    <div
      onClick={() => inputRef.current.click()}
      title="Добави снимка"
      style={{
        width: 44, height: 44, flexShrink: 0,
        border: src ? 'none' : '1px dashed rgba(245,166,35,.3)',
        borderRadius: 2, overflow: 'hidden', cursor: 'pointer',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: src ? 'none' : 'rgba(245,166,35,.04)',
        transition: 'border-color .2s',
      }}
      onMouseEnter={e => { if (!src) e.currentTarget.style.borderColor = 'rgba(245,166,35,.7)' }}
      onMouseLeave={e => { if (!src) e.currentTarget.style.borderColor = 'rgba(245,166,35,.3)' }}
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        style={{ display: 'none' }}
        onChange={e => {
          const file = e.target.files[0]
          if (!file) return
          const reader = new FileReader()
          reader.onload = ev => onPhotoChange(itemKey, ev.target.result)
          reader.readAsDataURL(file)
        }}
      />
      {src
        ? <img src={src} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        : <i className="ti ti-camera" aria-hidden="true" style={{ fontSize: 14, color: 'rgba(245,166,35,.4)' }} />
      }
    </div>
  )
}

function MenuItem({ item, itemKey, withPhoto, photos, onPhotoChange }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 8,
      padding: '8px 0', borderBottom: '1px solid rgba(255,255,255,.05)',
    }}>
      {withPhoto && (
        <PhotoSlot itemKey={itemKey} photos={photos} onPhotoChange={onPhotoChange} />
      )}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 14, color: 'var(--text)', lineHeight: 1.3, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {item.name}
        </div>
        {item.en && (
          <div style={{ fontFamily: 'var(--font-ui)', fontSize: 9, letterSpacing: 1, color: 'rgba(245,166,35,.45)', marginTop: 2 }}>
            {item.en}
          </div>
        )}
      </div>
      <DotLine />
      {item.weight && (
        <span style={{ fontFamily: 'var(--font-ui)', fontSize: 10, color: 'var(--muted)', whiteSpace: 'nowrap' }}>
          {item.weight}
        </span>
      )}
    </div>
  )
}

function ColContent({ col, pageId, photos, onPhotoChange }) {
  if (col.groups) {
    return col.groups.map((g, gi) => (
      <div key={gi} style={{ marginBottom: gi < col.groups.length - 1 ? '1.1rem' : 0 }}>
        <CatLabel>{g.label}</CatLabel>
        {g.items.map((item, ii) => (
          <MenuItem
            key={ii}
            item={item}
            itemKey={`${pageId}-${g.label}-${ii}`}
            withPhoto={!!g.photoItems || item.photo !== undefined}
            photos={photos}
            onPhotoChange={onPhotoChange}
          />
        ))}
      </div>
    ))
  }
  return (
    <>
      <CatLabel>{col.label}</CatLabel>
      {col.items.map((item, ii) => (
        <MenuItem
          key={ii}
          item={item}
          itemKey={`${pageId}-${col.label}-${ii}`}
          withPhoto={item.photo !== undefined}
          photos={photos}
          onPhotoChange={onPhotoChange}
        />
      ))}
    </>
  )
}

/* ── page renderers ── */
function CoverPage() {
  return (
    <div style={{ width: '100%', height: BOOK_HEIGHT, background: 'var(--dark)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', width: '150%', height: '44%', background: 'var(--gold)', top: '29%', left: '-25%', transform: 'rotate(-8deg)' }} />
      <div style={{ position: 'relative', zIndex: 2 }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 64, fontWeight: 300, color: '#fff', letterSpacing: 10, lineHeight: 1 }}>
          TAURANT
        </h1>
        <p style={{ fontFamily: 'var(--font-ui)', fontSize: 9, letterSpacing: 4, textTransform: 'uppercase', color: 'rgba(0,0,0,.55)', marginTop: '1rem' }}>
          Българска кухня · Семейна атмосфера
        </p>
      </div>
      <p style={{ position: 'absolute', bottom: '2rem', fontFamily: 'var(--font-ui)', fontSize: 9, letterSpacing: 3, textTransform: 'uppercase', color: 'rgba(255,255,255,.2)', zIndex: 2 }}>
        Меню 2026
      </p>
    </div>
  )
}

function BackPage() {
  return (
    <div style={{ width: '100%', height: BOOK_HEIGHT, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', width: '150%', height: '44%', background: 'rgba(245,166,35,.06)', top: '29%', left: '-25%', transform: 'rotate(-8deg)' }} />
      <div style={{ position: 'relative', zIndex: 2 }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 38, fontWeight: 300, color: 'rgba(255,255,255,.12)', letterSpacing: 8 }}>TAURANT</div>
        <p style={{ fontFamily: 'var(--font-ui)', fontSize: 9, letterSpacing: 4, textTransform: 'uppercase', color: 'rgba(245,166,35,.35)', marginTop: '1rem' }}>
          Благодарим ви · Thank you
        </p>
      </div>
    </div>
  )
}

function ContentPage({ page, photos, onPhotoChange }) {
  const isSingleCol = page.columns.length === 1

  return (
    <div style={{ width: '100%', height: BOOK_HEIGHT, overflow: 'hidden', padding: '2rem 2rem 1.5rem' }}>
      {/* header */}
      <div style={{ textAlign: 'center', paddingBottom: '1.25rem', marginBottom: '1.5rem', borderBottom: '1px solid rgba(245,166,35,.18)' }}>
        <p style={{ fontFamily: 'var(--font-ui)', fontSize: 9, letterSpacing: 4, textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '.4rem' }}>{page.eyebrow}</p>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 300, letterSpacing: 3, color: '#fff' }}>{page.title}</h2>
      </div>
      {/* columns */}
      <div style={{ display: 'grid', gridTemplateColumns: isSingleCol ? '1fr' : '1fr 1fr', gap: '0 2rem' }}>
        {page.columns.map((col, ci) => (
          <ColContent key={ci} col={col} pageId={page.id} photos={photos} onPhotoChange={onPhotoChange} />
        ))}
      </div>
    </div>
  )
}

/* ── main FlipBook ── */
export function MenuBook() {
  const [cur, setCur] = useState(0)
  const [dir, setDir] = useState(1)
  const [animating, setAnimating] = useState(false)
  const [displayed, setDisplayed] = useState(0)
  const [photos, setPhotos] = useState({})
  const total = PAGES.length

  const onPhotoChange = useCallback((key, dataUrl) => {
    setPhotos(prev => ({ ...prev, [key]: dataUrl }))
  }, [])

  const flip = (d) => {
    if (animating) return
    const next = cur + d
    if (next < 0 || next >= total) return
    setDir(d)
    setAnimating(true)
    setDisplayed(next)
    setTimeout(() => {
      setCur(next)
      setAnimating(false)
    }, 340)
  }

  const renderPage = (pg, photos, onPhotoChange) => {
    if (pg.type === 'cover') return <CoverPage />
    if (pg.type === 'back') return <BackPage />
    return <ContentPage page={pg} photos={photos} onPhotoChange={onPhotoChange} />
  }

  return (
    <section id="menu" style={{ background: 'var(--dark2)', padding: '5rem 2rem', borderBottom: '1px solid var(--border)' }}>
      {/* section header */}
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <p style={{ fontFamily: 'var(--font-ui)', fontSize: 10, letterSpacing: 5, textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '.6rem' }}>Нашата кухня</p>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 34, fontWeight: 300, color: '#fff', letterSpacing: 2, marginBottom: '.9rem' }}>Меню</h2>
        <div style={{ width: 40, height: 1, background: 'var(--gold)', margin: '0 auto' }} />
      </div>

      <div style={{ maxWidth: 680, margin: '0 auto' }}>
        {/* viewport — fixed height, no overflow */}
        <div style={{
          width: '100%', height: BOOK_HEIGHT,
          border: '1px solid var(--border)',
          background: 'var(--dark3)',
          position: 'relative', overflow: 'hidden',
        }}>
          {/* outgoing page */}
          {animating && (
            <div style={{
              position: 'absolute', inset: 0,
              opacity: 0,
              transform: dir > 0 ? 'translateX(-50px)' : 'translateX(50px)',
              transition: 'opacity .28s ease, transform .28s ease',
              pointerEvents: 'none',
            }}>
              {renderPage(PAGES[cur], photos, onPhotoChange)}
            </div>
          )}
          {/* incoming / static page */}
          <div style={{
            position: 'absolute', inset: 0,
            opacity: animating ? 1 : 1,
            transform: animating ? 'translateX(0)' : 'none',
            animation: animating ? (dir > 0 ? 'slideInR .34s ease forwards' : 'slideInL .34s ease forwards') : 'none',
          }}>
            {renderPage(PAGES[displayed], photos, onPhotoChange)}
          </div>
        </div>

        {/* controls */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 14 }}>
          <button
            onClick={() => flip(-1)}
            disabled={cur === 0}
            style={{
              fontFamily: 'var(--font-ui)', fontSize: 10, letterSpacing: 2, textTransform: 'uppercase',
              background: 'transparent', border: '1px solid rgba(245,166,35,.3)', color: 'var(--gold)',
              padding: '9px 20px', cursor: cur === 0 ? 'default' : 'pointer',
              opacity: cur === 0 ? .2 : 1, display: 'flex', alignItems: 'center', gap: 6, transition: 'all .2s',
            }}
          >
            <i className="ti ti-arrow-left" aria-hidden="true" /> Назад
          </button>

          {/* dots */}
          <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
            {PAGES.map((_, i) => (
              <div
                key={i}
                onClick={() => flip(i - cur)}
                style={{
                  width: i === cur ? 16 : 5, height: 5,
                  borderRadius: i === cur ? 3 : '50%',
                  background: i === cur ? 'var(--gold)' : 'rgba(255,255,255,.15)',
                  cursor: 'pointer', transition: 'all .2s',
                }}
              />
            ))}
            <span style={{ fontFamily: 'var(--font-ui)', fontSize: 10, color: 'var(--muted)', marginLeft: 8 }}>
              {cur + 1} / {total}
            </span>
          </div>

          <button
            onClick={() => flip(1)}
            disabled={cur === total - 1}
            style={{
              fontFamily: 'var(--font-ui)', fontSize: 10, letterSpacing: 2, textTransform: 'uppercase',
              background: 'transparent', border: '1px solid rgba(245,166,35,.3)', color: 'var(--gold)',
              padding: '9px 20px', cursor: cur === total - 1 ? 'default' : 'pointer',
              opacity: cur === total - 1 ? .2 : 1, display: 'flex', alignItems: 'center', gap: 6, transition: 'all .2s',
            }}
          >
            Напред <i className="ti ti-arrow-right" aria-hidden="true" />
          </button>
        </div>
      </div>

      <style>{`
        @keyframes slideInR { from { opacity:0; transform:translateX(50px) } to { opacity:1; transform:translateX(0) } }
        @keyframes slideInL { from { opacity:0; transform:translateX(-50px) } to { opacity:1; transform:translateX(0) } }
      `}</style>
    </section>
  )
}
