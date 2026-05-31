import Link from 'next/link'

export default function Footer() {
  return (
    <footer style={{ background: 'var(--ink)', color: 'var(--bg)', marginTop: 80 }}>
      <div className="page wrap" style={{ padding: '96px var(--pad-page) 40px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr 1fr', gap: 48 }} className="ftr-grid">
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 42, fontWeight: 300, letterSpacing: '-0.02em', lineHeight: 1.05 }}>
              Sol Cámara
            </div>
            <p style={{ marginTop: 16, color: 'rgba(245,241,234,.6)', maxWidth: 320, lineHeight: 1.6 }}>
              Bienes raíces premium en Ciudad de México. Representación privada para propietarios y compradores exigentes — Lomas, Bosques, Santa Fe e Interlomas.
            </p>
          </div>

          <div>
            <div className="kicker" style={{ color: 'rgba(245,241,234,.5)' }}>Navegación</div>
            <ul style={{ listStyle: 'none', padding: 0, marginTop: 18, display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[['/', 'Inicio'], ['/propiedades', 'Propiedades'], ['/quiero-vender', 'Valuación'], ['/contacto', 'Contacto']].map(([href, label]) => (
                <li key={href}>
                  <Link href={href} style={{ color: 'rgba(245,241,234,.85)', fontSize: 14 }}>{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="kicker" style={{ color: 'rgba(245,241,234,.5)' }}>Contacto</div>
            <ul style={{ listStyle: 'none', padding: 0, marginTop: 18, display: 'flex', flexDirection: 'column', gap: 12, color: 'rgba(245,241,234,.85)', fontSize: 14 }}>
              <li>+52 55 7925 4390</li>
              <li>sol@solcamara.mx</li>
              <li style={{ fontFamily: 'var(--font-sans)', fontSize: 12, letterSpacing: '0.08em', color: 'rgba(245,241,234,.55)' }}>
                ZONA PONIENTE<br />CIUDAD DE MÉXICO
              </li>
            </ul>
          </div>

          <div>
            <div className="kicker" style={{ color: 'rgba(245,241,234,.5)' }}>Acceso directo</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 18 }}>
              <Link href="/contacto" style={{
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                height: 48, padding: '0 20px', border: '1px solid rgba(245,241,234,.3)',
                color: 'rgba(245,241,234,.85)', fontSize: 14, fontFamily: 'var(--font-sans)',
              }}>
                Agendar llamada →
              </Link>
              <Link href="/quiero-vender" style={{
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                height: 48, padding: '0 20px',
                background: 'rgba(245,241,234,.1)', border: '1px solid rgba(245,241,234,.15)',
                color: 'rgba(245,241,234,.7)', fontSize: 14, fontFamily: 'var(--font-sans)',
              }}>
                Valuar mi propiedad →
              </Link>
            </div>
          </div>
        </div>

        <hr style={{ border: 0, height: 1, background: 'rgba(245,241,234,.15)', margin: '56px 0 24px' }} />

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 24, padding: '4px 0 28px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
            <span className="kicker" style={{ color: 'rgba(245,241,234,.5)' }}>Afiliada a</span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/remax-habitar-plus.png" alt="RE/MAX Habitar Plus" style={{ height: 40, width: 'auto' }} />
          </div>
          <span style={{ color: 'rgba(245,241,234,.55)', fontFamily: 'var(--font-sans)', fontSize: 11, letterSpacing: '0.16em', textTransform: 'uppercase', textAlign: 'right' }}>
            Respaldo de la red inmobiliaria #1 del mundo · 110+ países
          </span>
        </div>

        <hr style={{ border: 0, height: 1, background: 'rgba(245,241,234,.15)', margin: '0 0 24px' }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16, fontFamily: 'var(--font-sans)', fontSize: 10.5, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'rgba(245,241,234,.45)' }}>
          <span>© {new Date().getFullYear()} Sol Cámara · Todos los derechos reservados</span>
          <span>AMPI · RE/MAX Habitar Plus · Aviso de privacidad</span>
        </div>
      </div>
    </footer>
  )
}
