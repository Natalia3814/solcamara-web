'use client'
import { useState } from 'react'

export default function WhatsApp() {
  const [open, setOpen] = useState(false)
  const msg = 'Hola Sol, me gustaría conocer más sobre una propiedad.'
  const num = '5215579254390'

  return (
    <>
      {open && (
        <div className="wa-pop">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 40, height: 40, borderRadius: '50%', overflow: 'hidden', background: 'var(--bg-2)' }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/sol-portrait.jpg" alt="Sol Cámara" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 18 }}>Sol Cámara</div>
                <div style={{ fontSize: 12, color: 'var(--muted)' }}>
                  <span style={{ color: '#25D366' }}>●</span> En línea
                </div>
              </div>
            </div>
            <button onClick={() => setOpen(false)} style={{ border: 0, background: 'transparent', fontSize: 20, cursor: 'pointer', color: 'var(--muted)' }}>×</button>
          </div>
          <div style={{ background: 'var(--bg-2)', padding: 14, marginTop: 14, fontSize: 13.5, lineHeight: 1.55 }}>
            Hola, soy Sol. Te respondo personalmente — usualmente en menos de 30 minutos durante horario hábil.
          </div>
          <a
            href={`https://wa.me/${num}?text=${encodeURIComponent(msg)}`}
            target="_blank"
            rel="noreferrer"
            className="btn"
            style={{ width: '100%', justifyContent: 'center', marginTop: 14, background: '#25D366', borderColor: '#25D366' }}
          >
            Iniciar conversación <span className="arrow">→</span>
          </a>
        </div>
      )}
      <button className="wa-float" onClick={() => setOpen(!open)} aria-label="WhatsApp">
        <svg viewBox="0 0 24 24">
          <path d="M20.52 3.48A11.93 11.93 0 0 0 12.04 0C5.46 0 .12 5.34.12 11.91c0 2.1.55 4.15 1.6 5.96L0 24l6.31-1.66a11.92 11.92 0 0 0 5.73 1.46h.01c6.57 0 11.91-5.34 11.91-11.91 0-3.18-1.24-6.17-3.44-8.41ZM12.05 21.8h-.01a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.23-.37a9.84 9.84 0 0 1-1.51-5.26c0-5.45 4.43-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 6.99c0 5.45-4.43 9.88-9.89 9.88Zm5.42-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15s-.77.97-.94 1.17c-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48a9.04 9.04 0 0 1-1.66-2.07c-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51-.17-.01-.37-.01-.57-.01s-.52.07-.79.37c-.27.3-1.04 1.02-1.04 2.49 0 1.47 1.07 2.89 1.21 3.09.15.2 2.1 3.21 5.08 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z" />
        </svg>
      </button>
    </>
  )
}
