'use client'
import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const items = [
  { href: '/', label: 'Inicio' },
  { href: '/propiedades', label: 'Propiedades' },
  { href: '/quiero-vender', label: 'Valuación instantánea' },
  { href: '/contacto', label: 'Contacto' },
]

export default function Nav() {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header style={{
      position: 'sticky', top: 0, zIndex: 30,
      background: 'var(--color-canvas)',
      borderBottom: '1px solid var(--color-hairline)',
    }}>
      <div className="page" style={{
        display: 'grid', gridTemplateColumns: '1fr auto 1fr',
        alignItems: 'center', gap: 24, padding: '14px var(--pad-page)',
      }}>
        {/* Left nav */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: 22, justifySelf: 'start' }} className="nav-center">
          {items.map(({ href, label }) => {
            const active = pathname === href || (href !== '/' && pathname.startsWith(href))
            return (
              <Link key={href} href={href} style={{
                fontFamily: 'var(--font-sans)', fontSize: 13, fontWeight: 700,
                letterSpacing: '0.3px', color: 'var(--color-ink)',
                opacity: active ? 1 : 0.85,
                borderBottom: active ? '1px solid var(--color-ink)' : '1px solid transparent',
                padding: '4px 0', transition: 'opacity .15s',
              }}>
                {label}
              </Link>
            )
          })}
        </nav>

        {/* Center wordmark */}
        <Link href="/" style={{
          display: 'inline-flex', flexDirection: 'column', alignItems: 'center',
          color: 'var(--color-ink)', textDecoration: 'none',
        }}>
          <span style={{
            fontFamily: 'var(--font-display)', fontWeight: 400,
            fontSize: 28, lineHeight: 1, letterSpacing: '-.2px',
          }}>Sol Cámara</span>
          <span style={{
            fontFamily: 'var(--font-sans)', fontSize: 9, fontWeight: 700,
            letterSpacing: '3px', color: 'var(--color-body)', marginTop: 4,
          }}>BIENES RAÍCES</span>
        </Link>

        {/* Right: RE/MAX + hamburger */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, justifySelf: 'end' }}>
          <span className="affiliate-label" style={{
            fontFamily: 'var(--font-sans)', fontSize: 10, fontWeight: 700,
            letterSpacing: '1.6px', textTransform: 'uppercase', color: 'var(--color-body)',
          }}>Afiliada a</span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/remax-plus.png" alt="RE/MAX Habitar Plus" style={{ height: 32, width: 'auto' }} />
          <button
            className="hamb"
            aria-label="Menú"
            onClick={() => setMenuOpen(true)}
            style={{ display: 'none', border: 0, background: 'transparent', cursor: 'pointer', width: 36, height: 36 }}
          >
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.5">
              <line x1="3" y1="7" x2="21" y2="7" /><line x1="3" y1="13" x2="21" y2="13" /><line x1="3" y1="19" x2="21" y2="19" />
            </svg>
          </button>
        </div>
      </div>

      <style>{`
        @media (max-width: 1080px) { .affiliate-label { display: none; } }
        @media (max-width: 860px) { .nav-center { display: none !important; } .hamb { display: inline-grid !important; place-items: center; } }
      `}</style>

      {menuOpen && (
        <div onClick={() => setMenuOpen(false)} style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,.4)', zIndex: 40,
        }}>
          <div onClick={e => e.stopPropagation()} style={{
            position: 'absolute', right: 0, top: 0, bottom: 0, width: 'min(360px, 90vw)',
            background: 'var(--color-canvas)', padding: '24px 28px',
            display: 'flex', flexDirection: 'column', gap: 22,
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span className="kicker">Menú</span>
              <button onClick={() => setMenuOpen(false)} style={{ border: 0, background: 'transparent', fontSize: 22, cursor: 'pointer' }}>×</button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4, marginTop: 12 }}>
              {items.map(({ href, label }) => (
                <Link key={href} href={href} onClick={() => setMenuOpen(false)} style={{
                  fontFamily: 'var(--font-display)', fontSize: 32, fontWeight: 400,
                  borderBottom: '1px solid var(--color-hairline)', padding: '14px 0',
                  letterSpacing: '-0.015em', color: 'var(--color-ink)',
                }}>{label}</Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
