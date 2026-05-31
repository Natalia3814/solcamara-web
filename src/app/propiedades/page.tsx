'use client'
import { useState, useMemo } from 'react'
import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import WhatsApp from '@/components/WhatsApp'
import { PROPERTIES, fmtPrice, type Property } from '@/lib/properties'

const STATUS_LABELS: Record<string, string> = {
  new: 'Nuevo', available: 'Disponible', reserved: 'Reservada', sold: 'Vendida',
}

function PropertyCard({ p }: { p: Property }) {
  return (
    <Link href={`/propiedades/${p.id}`} className="pcard" style={{ textDecoration: 'none' }}>
      <div className="plate zoom pcard-img" style={{ position: 'relative' }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={p.img} alt={p.name} loading="lazy" />
        <span className="caption">{p.code} · {p.style}</span>
        <span style={{ position: 'absolute', top: 14, left: 14, zIndex: 2 }}>
          <span className="pill">
            <span className="led" style={{ background: p.status === 'sold' ? '#757575' : p.status === 'new' ? '#000' : '#000' }} />
            {STATUS_LABELS[p.status]}
          </span>
        </span>
      </div>
      <div>
        <div className="pcard-meta">
          <div>
            <div className="pcard-name">{p.name}</div>
            <div className="pcard-loc">{p.loc}</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div className="pcard-price">{fmtPrice(p.price)} <span style={{ fontFamily: 'var(--font-sans)', fontSize: 11, color: 'var(--color-body)' }}>USD</span></div>
          </div>
        </div>
        <div className="pcard-row">
          <span className="pcard-spec">{p.br} REC</span>
          <span className="pcard-spec">{p.ba} BAÑOS</span>
          <span className="pcard-spec">{p.m2} M²</span>
          <span className="pcard-spec">{p.view}</span>
        </div>
      </div>
    </Link>
  )
}

const PRICE_RANGES: Record<string, [number, number]> = {
  r1: [1_000_000, 2_000_000],
  r2: [2_000_000, 5_000_000],
  r3: [5_000_000, 10_000_000],
  r4: [10_000_000, 99_000_000],
}

const ZONES = ['Bosques de las Lomas', 'Lomas de Chapultepec', 'Interlomas', 'Lomas de Tecamachalco', 'Santa Fe']

export default function PropiedadesPage() {
  const [range, setRange] = useState('all')
  const [zone, setZone] = useState('all')

  const items = useMemo(() => PROPERTIES.filter(p => {
    if (range !== 'all') {
      const [lo, hi] = PRICE_RANGES[range]
      if (p.price < lo || p.price > hi) return false
    }
    if (zone !== 'all' && !p.loc.includes(zone)) return false
    return true
  }), [range, zone])

  const Pill = ({ active, children, onClick }: { active: boolean; children: React.ReactNode; onClick: () => void }) => (
    <button onClick={onClick} style={{
      height: 36, padding: '0 14px',
      border: '1px solid var(--color-hairline)',
      background: active ? 'var(--ink)' : 'transparent',
      color: active ? 'var(--bg)' : 'var(--ink)',
      fontFamily: 'var(--font-sans)', fontSize: 11, letterSpacing: '0.1em',
      textTransform: 'uppercase', cursor: 'pointer', borderRadius: 999,
      transition: 'all .2s',
    }}>{children}</button>
  )

  return (
    <>
      <Nav />

      {/* Hero */}
      <section style={{ padding: '140px 0 80px', borderBottom: '1px solid var(--color-hairline)' }}>
        <div className="page wrap">
          <div style={{ maxWidth: 720 }}>
            <h1 className="h-display" style={{ margin: '20px 0 0' }}>
              Propiedades<br /><em>en venta.</em>
            </h1>
          </div>
        </div>
      </section>

      {/* Filter bar */}
      <div style={{ position: 'sticky', top: 72, background: 'var(--bg)', zIndex: 10, borderBottom: '1px solid var(--color-hairline)', padding: '22px 0' }}>
        <div className="page wrap" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'flex', gap: 24, alignItems: 'center', flexWrap: 'wrap', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
              <div>
                <div className="kicker" style={{ marginBottom: 8 }}>Precio</div>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                  {[['all', 'Todos'], ['r1', '$1–$2M'], ['r2', '$2–$5M'], ['r3', '$5–$10M'], ['r4', '$10M+']].map(([id, label]) => (
                    <Pill key={id} active={range === id} onClick={() => setRange(id)}>{label}</Pill>
                  ))}
                </div>
              </div>
              <div>
                <div className="kicker" style={{ marginBottom: 8 }}>Zona</div>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                  <Pill active={zone === 'all'} onClick={() => setZone('all')}>Todas</Pill>
                  {ZONES.map(z => (
                    <Pill key={z} active={zone === z} onClick={() => setZone(z)}>{z.replace('Lomas de ', '')}</Pill>
                  ))}
                </div>
              </div>
            </div>
            <span style={{ fontFamily: 'var(--font-sans)', fontSize: 11, color: 'var(--color-body)', letterSpacing: '0.12em', fontWeight: 700 }}>
              {String(items.length).padStart(2, '0')} RESULTADOS
            </span>
          </div>
        </div>
      </div>

      {/* Grid */}
      <section style={{ padding: '56px 0 96px' }}>
        <div className="page wrap">
          <div className="grid-3">
            {items.map(p => <PropertyCard key={p.id} p={p} />)}
          </div>
          {items.length === 0 && (
            <div style={{ textAlign: 'center', padding: '80px 0', color: 'var(--color-body)' }}>
              <h3 className="h-3">Sin resultados con esos filtros.</h3>
              <button className="link" style={{ marginTop: 24 }} onClick={() => { setRange('all'); setZone('all') }}>
                Limpiar filtros →
              </button>
            </div>
          )}
        </div>
      </section>

      <Footer />
      <WhatsApp />
    </>
  )
}
