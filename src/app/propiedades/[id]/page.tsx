'use client'
import { useState } from 'react'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import WhatsApp from '@/components/WhatsApp'
import { PROPERTIES, fmtPrice } from '@/lib/properties'

const STATUS_LABELS: Record<string, string> = {
  new: 'Nuevo', available: 'Disponible', reserved: 'Reservada', sold: 'Vendida',
}

export default function PropertyDetailPage() {
  const { id } = useParams<{ id: string }>()
  const p = PROPERTIES.find(x => x.id === id) || PROPERTIES[0]
  const [activeImg, setActiveImg] = useState(0)

  const mxnPrice = (p.price * 18.5 / 1_000_000).toFixed(2)
  const pricePerM2 = Math.round(p.price / p.m2).toLocaleString()

  return (
    <>
      <Nav />

      {/* Hero gallery */}
      <section style={{ paddingTop: 96, background: 'var(--bg)' }}>
        <div className="page wrap" style={{ paddingTop: 24, paddingBottom: 32 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: 16, marginBottom: 24 }}>
            <Link href="/propiedades" className="link">← Portafolio</Link>
            <span style={{ fontFamily: 'var(--font-sans)', fontSize: 11, letterSpacing: '0.16em', color: 'var(--color-body)', textTransform: 'uppercase' }}>
              {p.code} · {STATUS_LABELS[p.status]}
            </span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gridTemplateRows: 'auto auto', gap: 16, height: 640 }} className="gallery-grid">
            <div className="plate" style={{ gridRow: '1 / span 2', height: '100%' }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.gallery[activeImg]} alt={p.name} />
              <span className="caption">{String(activeImg + 1).padStart(2, '0')} / {String(p.gallery.length).padStart(2, '0')}</span>
            </div>
            <div className="plate" style={{ height: '100%' }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.gallery[(activeImg + 1) % p.gallery.length]} alt="" />
            </div>
            <div className="plate" style={{ height: '100%' }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.gallery[(activeImg + 2) % p.gallery.length]} alt="" />
            </div>
          </div>

          {/* Thumbs */}
          <div style={{ display: 'flex', gap: 10, marginTop: 16, overflowX: 'auto', paddingBottom: 4 }}>
            {p.gallery.map((g, i) => (
              <button key={i} onClick={() => setActiveImg(i)} style={{
                border: 0, padding: 0, cursor: 'pointer', flex: '0 0 auto',
                width: 110, height: 80, background: 'var(--bg-2)',
                outline: activeImg === i ? '2px solid var(--ink)' : 'none', outlineOffset: 2,
              }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={g} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </button>
            ))}
          </div>
        </div>

        <style>{`
          @media (max-width: 900px) {
            .gallery-grid { grid-template-columns: 1fr !important; height: auto !important; }
            .gallery-grid > div { height: 240px !important; }
            .gallery-grid > div:first-child { grid-row: auto !important; height: 380px !important; }
          }
        `}</style>
      </section>

      {/* Headline + sidebar */}
      <section style={{ padding: '56px 0 80px', borderTop: '1px solid var(--color-hairline)', borderBottom: '1px solid var(--color-hairline)' }}>
        <div className="page wrap">
          <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 'clamp(40px, 6vw, 96px)', alignItems: 'start' }} className="grid-2">
            <div>
              <div className="kicker">{p.loc}</div>
              <h1 className="h-display" style={{ margin: '16px 0 8px', fontSize: 'clamp(48px, 7vw, 110px)' }}>{p.name}</h1>
              <p className="lede" style={{ marginTop: 24, maxWidth: '56ch' }}>
                Una residencia {p.style.toLowerCase()} de {p.m2} m² con vista a {p.view.toLowerCase()}, situada en una de las zonas más deseadas de {p.loc.split(',')[0]}. Acabados nobles, programa privado, transición fluida entre interior y exterior.
              </p>
              <div style={{ marginTop: 40 }}>
                <div className="specs">
                  {[['REC', p.br], ['BAÑOS', p.ba], ['M²', `${p.m2} m²`], ['TERRENO', p.lot ? `${p.lot} m²` : '—']].map(([label, value]) => (
                    <div key={label as string}>
                      <div className="lab2">{label as string}</div>
                      <div className="val">{value as string | number}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <aside style={{ position: 'sticky', top: 100, border: '1px solid var(--color-hairline)', padding: '32px 28px', background: 'var(--bg-2)' }}>
              <div className="kicker">Precio</div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 56, fontWeight: 300, lineHeight: 1, marginTop: 6, letterSpacing: '-0.02em' }}>
                {fmtPrice(p.price)} <span style={{ fontFamily: 'var(--font-sans)', fontSize: 14, color: 'var(--color-body)', verticalAlign: 'super' }}>USD</span>
              </div>
              <div className="small" style={{ marginTop: 6 }}>
                ≈ ${mxnPrice}M MXN · ${pricePerM2} USD/m²
              </div>
              <hr style={{ border: 0, height: 1, background: 'var(--color-hairline)', margin: '24px 0' }} />
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <Link href={`/contacto?propiedad=${p.id}`} className="btn" style={{ width: '100%', justifyContent: 'center' }}>
                  Solicitar visita <span className="arrow">→</span>
                </Link>
                <a href={`https://wa.me/5215579254390?text=${encodeURIComponent(`Hola Sol, me interesa la propiedad ${p.code} - ${p.name}`)}`}
                  target="_blank" rel="noreferrer" className="btn ghost" style={{ width: '100%', justifyContent: 'center' }}>
                  Consultar por WhatsApp
                </a>
              </div>
              <div style={{ marginTop: 22, paddingTop: 22, borderTop: '1px solid var(--color-hairline)', display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontFamily: 'var(--font-sans)', fontSize: 10.5, letterSpacing: '0.16em', color: 'var(--color-body)', textTransform: 'uppercase' }}>Respuesta</span>
                <span style={{ fontFamily: 'var(--font-sans)', fontSize: 10.5, letterSpacing: '0.16em', color: 'var(--ink)', textTransform: 'uppercase' }}>&lt; 30 MIN · LUN-SÁB</span>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="section">
        <div className="page wrap">
          <div className="grid-2" style={{ gap: 'clamp(40px, 6vw, 96px)', alignItems: 'start' }}>
            <div>
              <div className="divider-num"><span>01</span><span>La residencia</span></div>
              <h2 className="h-2" style={{ marginTop: 24, marginBottom: 24 }}>
                Diseñada para vivirse, no <em>para fotografiarse.</em>
              </h2>
              <p className="body">
                {p.br} habitaciones, {p.ba} baños, y una distribución que desaparece las divisiones — la cocina, el comedor y la sala se viven como una sola habitación de día. Vista a {p.view.toLowerCase()}.
              </p>
              <p className="body" style={{ marginTop: 16 }}>
                Estilo {p.style}. Construida en {p.year}. Acceso controlado y todo lo necesario para mudarte el mismo día.
              </p>
            </div>
            <div>
              <div className="kicker">Detalles técnicos</div>
              <table style={{ width: '100%', marginTop: 12, borderCollapse: 'collapse', fontSize: 14 }}>
                <tbody>
                  {[['Año de construcción', p.year], ['Estilo', p.style], ['Estatus jurídico', 'Escriturada · libre de gravamen'], ['MLS ID', p.code]].map(([l, v], i) => (
                    <tr key={i} style={{ borderBottom: '1px solid var(--color-hairline)' }}>
                      <td style={{ padding: '12px 0', color: 'var(--color-body)', fontFamily: 'var(--font-sans)', fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase' }}>{l as string}</td>
                      <td style={{ padding: '12px 0', textAlign: 'right' }}>{v as string | number}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Wide photo */}
      <section style={{ padding: '24px 0 48px' }}>
        <div className="page wrap">
          <div className="plate" style={{ aspectRatio: '21/9' }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.gallery[Math.min(3, p.gallery.length - 1)]} alt={p.name} />
            <span className="caption">{p.code} · VISTA EXTERIOR</span>
          </div>
        </div>
      </section>

      {/* Similar */}
      <section className="section">
        <div className="page wrap">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 48, flexWrap: 'wrap', gap: 16 }}>
            <div>
              <div className="divider-num"><span>02</span><span>También podría interesarte</span></div>
              <h2 className="h-2" style={{ marginTop: 16 }}>Otras residencias similares</h2>
            </div>
            <Link href="/propiedades" className="link">Ver todas →</Link>
          </div>
          <div className="grid-3">
            {PROPERTIES.filter(x => x.id !== p.id).slice(0, 3).map(q => (
              <Link key={q.id} href={`/propiedades/${q.id}`} className="pcard" style={{ textDecoration: 'none' }}>
                <div className="plate zoom pcard-img">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={q.img} alt={q.name} loading="lazy" />
                  <span className="caption">{q.code}</span>
                </div>
                <div>
                  <div className="pcard-meta">
                    <div>
                      <div className="pcard-name">{q.name}</div>
                      <div className="pcard-loc">{q.loc}</div>
                    </div>
                    <div className="pcard-price">{fmtPrice(q.price)} <span style={{ fontFamily: 'var(--font-sans)', fontSize: 11, color: 'var(--color-body)' }}>USD</span></div>
                  </div>
                  <div className="pcard-row">
                    <span className="pcard-spec">{q.br} REC</span>
                    <span className="pcard-spec">{q.m2} M²</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <WhatsApp />
    </>
  )
}
