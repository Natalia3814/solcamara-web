import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import WhatsApp from '@/components/WhatsApp'
import Link from 'next/link'

const ZONES_LINE = 'BOSQUES DE LAS LOMAS · LOMAS DE CHAPULTEPEC · INTERLOMAS · TECAMACHALCO · LA HERRADURA · '

export default function HomePage() {
  return (
    <>
      <Nav />
      <section style={{
        position: 'relative', minHeight: 'calc(100vh - 86px)',
        background: 'var(--color-canvas)', color: 'var(--color-ink)',
        display: 'flex', flexDirection: 'column',
      }}>
        <div style={{
          flex: 1, display: 'flex', flexDirection: 'column',
          justifyContent: 'center', alignItems: 'center',
          padding: 'clamp(56px, 9vh, 96px) clamp(20px, 5vw, 80px)',
          textAlign: 'center',
        }}>
          <div style={{ maxWidth: 1100, width: '100%' }}>
            <div style={{
              fontFamily: 'var(--font-sans)', fontSize: 13, fontWeight: 600,
              letterSpacing: '4px', textTransform: 'uppercase',
              color: 'var(--color-body)', marginBottom: 'clamp(20px, 3.5vh, 36px)',
            }}>
              Ciudad de México
            </div>

            <h1 style={{
              fontFamily: 'var(--font-display)', fontWeight: 400,
              fontSize: 'clamp(56px, 8vw, 104px)', lineHeight: 1.0,
              letterSpacing: '-1px', margin: 0, color: 'var(--color-ink)',
            }}>
              Zona Poniente
            </h1>

            <div className="zones-marquee" style={{ margin: 'clamp(28px, 4.5vh, 48px) auto 0' }}>
              <div className="zones-track">
                <span>{ZONES_LINE}</span>
                <span aria-hidden="true">{ZONES_LINE}</span>
              </div>
            </div>

            <p style={{
              marginTop: 'clamp(24px, 4vh, 40px)', marginInline: 'auto', maxWidth: '52ch',
              fontFamily: 'var(--font-serif)', fontSize: 19, fontWeight: 400,
              lineHeight: 1.5, color: 'var(--color-ink)',
            }}>
              Tu siguiente decisión inmobiliaria empieza aquí.
            </p>

            <div className="hero-ctas">
              <Link href="/quiero-vender" className="hero-cta hero-cta--primary">Me interesa vender</Link>
              <Link href="/propiedades" className="hero-cta hero-cta--secondary">Me interesa comprar</Link>
            </div>

            <div className="hero-contact-wrap">
              <Link href="/contacto" className="hero-contact">
                Contacto <span className="hero-contact-arrow" aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>

        <div style={{
          borderTop: '1px solid var(--color-hairline)',
          padding: '16px var(--pad-page)',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16,
          fontFamily: 'var(--font-sans)', fontSize: 11, fontWeight: 700,
          letterSpacing: '1.6px', textTransform: 'uppercase', color: 'var(--color-body)',
        }} className="bottom-strip">
          <span>Sol Cámara</span>
          <span>Bienes Raíces</span>
          <span style={{ textAlign: 'right' }}>© 2026</span>
        </div>
      </section>

      <WhatsApp />

      <style>{`
        .zones-marquee {
          width: 100%; overflow: hidden;
          -webkit-mask-image: linear-gradient(90deg, transparent 0%, #000 18%, #000 82%, transparent 100%);
          mask-image: linear-gradient(90deg, transparent 0%, #000 18%, #000 82%, transparent 100%);
        }
        .zones-track { display: inline-flex; white-space: nowrap; will-change: transform; animation: zonesScroll 52s linear infinite; }
        .zones-track > span { display: inline-block; font-family: var(--font-sans); font-size: 12px; font-weight: 700; letter-spacing: 2.6px; text-transform: uppercase; color: var(--color-body); }
        @keyframes zonesScroll { from { transform: translateX(-50%); } to { transform: translateX(0); } }
        @media (prefers-reduced-motion: reduce) { .zones-track { animation: none; transform: translateX(-25%); } }
        .hero-ctas { display: flex; justify-content: center; gap: 14px; flex-wrap: wrap; margin-top: clamp(28px, 4.5vh, 36px); }
        .hero-cta { appearance: none; cursor: pointer; width: 200px; height: 54px; padding: 0 24px; display: inline-flex; align-items: center; justify-content: center; border-radius: 2px; font-family: var(--font-sans); font-size: 14.5px; font-weight: 600; letter-spacing: 0.02em; transition: background-color .2s ease, color .2s ease, border-color .2s ease; }
        .hero-cta--primary { background: var(--color-ink); color: var(--color-on-primary); border: 1px solid var(--color-ink); }
        .hero-cta--primary:hover { background: var(--color-canvas); color: var(--color-ink); }
        .hero-cta--secondary { background: transparent; color: var(--color-ink); border: 1px solid var(--color-ink); }
        .hero-cta--secondary:hover { background: var(--color-ink); color: var(--color-on-primary); }
        .hero-contact-wrap { margin-top: clamp(24px, 3.5vh, 32px); }
        .hero-contact { appearance: none; background: none; border: 0; cursor: pointer; display: inline-flex; align-items: center; gap: 7px; font-family: var(--font-sans); font-size: 13px; font-weight: 600; letter-spacing: 0.04em; color: var(--color-ink); padding-bottom: 3px; border-bottom: 1px solid transparent; transition: border-color .2s ease; }
        .hero-contact:hover { border-bottom-color: var(--color-ink); }
        .hero-contact-arrow { transition: transform .2s ease; display: inline-block; }
        .hero-contact:hover .hero-contact-arrow { transform: translateX(4px); }
        @media (max-width: 600px) { .hero-ctas { flex-direction: column; align-items: stretch; gap: 12px; padding: 0 6px; } .hero-cta { width: 100%; } .bottom-strip > span:nth-child(2) { display: none !important; } }
      `}</style>
    </>
  )
}
