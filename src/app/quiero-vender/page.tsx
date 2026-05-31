'use client'
import { useState } from 'react'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import WhatsApp from '@/components/WhatsApp'

// ── Price estimator logic ──────────────────────────────────────────────────
// Base prices per m² in USD by zone (source: propiedades.com, Lamudi, May 2025)
const ZONE_PRICES: Record<string, number> = {
  'Bosques de las Lomas': 4800,
  'Lomas de Chapultepec': 4200,
  'Interlomas': 3100,
  'Tecamachalco': 3400,
  'La Herradura': 3000,
  'Otra zona': 2800,
}
const TYPE_MULT: Record<string, number> = {
  'Casa': 1.0, 'Departamento': 0.88, 'Penthouse': 1.18,
  'Villa': 1.25, 'Residencia': 1.15, 'Club de golf': 1.35, 'Otro': 1.0,
}
const COND_MULT: Record<string, number> = {
  'Excelente/Remodelada': 1.12, 'Buen estado': 1.0, 'Necesita mantenimiento': 0.84,
}
const MXN_RATE = 18.5

function calcEstimate(zona: string, tipo: string, condicion: string, m2: number, anio: number) {
  const base = ZONE_PRICES[zona] || 3000
  const typeMult = TYPE_MULT[tipo] || 1
  const condMult = COND_MULT[condicion] || 1
  const age = 2025 - anio
  const ageMult = Math.max(0.75, 1 - age * 0.004)
  const midUSD = base * typeMult * condMult * ageMult * m2
  const rangeMin = Math.round(midUSD * 0.88)
  const rangeMax = Math.round(midUSD * 1.12)
  return {
    midUSD: Math.round(midUSD),
    rangeMin,
    rangeMax,
    midMXN: Math.round(midUSD * MXN_RATE),
  }
}

function fmt(n: number) {
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(2).replace(/\.?00$/, '')}M`
  return `$${(n / 1000).toFixed(0)}K`
}

// ── Step 1 ─────────────────────────────────────────────────────────────────
function Step1({ data, onChange, onNext }: {
  data: { zona: string; tipo: string; condicion: string }
  onChange: (k: string, v: string) => void
  onNext: () => void
}) {
  const zonas = ['Bosques de las Lomas', 'Lomas de Chapultepec', 'Interlomas', 'Tecamachalco', 'La Herradura', 'Otra zona']
  const tipos = ['Casa', 'Departamento', 'Penthouse', 'Villa', 'Residencia', 'Club de golf', 'Otro']
  const condiciones = ['Excelente/Remodelada', 'Buen estado', 'Necesita mantenimiento']

  const OptionBtn = ({ field, value }: { field: string; value: string }) => {
    const cur = data[field as keyof typeof data]
    return (
      <button type="button" onClick={() => onChange(field, value)} style={{
        padding: '10px 16px', border: '1px solid var(--color-hairline)', cursor: 'pointer',
        background: cur === value ? 'var(--ink)' : 'transparent',
        color: cur === value ? 'var(--bg)' : 'var(--ink)',
        fontFamily: 'var(--font-sans)', fontSize: 13, borderRadius: 2,
        transition: 'all .15s',
      }}>{value}</button>
    )
  }

  const ready = data.zona && data.tipo && data.condicion

  return (
    <div>
      <div style={{ marginBottom: 32 }}>
        <label className="lab">Zona</label>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 10 }}>
          {zonas.map(z => <OptionBtn key={z} field="zona" value={z} />)}
        </div>
      </div>
      <div style={{ marginBottom: 32 }}>
        <label className="lab">Tipo de propiedad</label>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 10 }}>
          {tipos.map(t => <OptionBtn key={t} field="tipo" value={t} />)}
        </div>
      </div>
      <div style={{ marginBottom: 40 }}>
        <label className="lab">Condición</label>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 10 }}>
          {condiciones.map(c => <OptionBtn key={c} field="condicion" value={c} />)}
        </div>
      </div>
      <button className="btn lg" onClick={onNext} disabled={!ready} style={{ opacity: ready ? 1 : 0.5 }}>
        Continuar <span className="arrow">→</span>
      </button>
    </div>
  )
}

// ── Step 2 ─────────────────────────────────────────────────────────────────
function Step2({ data, onChange, onNext, onBack, estimate }: {
  data: { m2: number; recamaras: string; anio: number }
  onChange: (k: string, v: string | number) => void
  onNext: () => void
  onBack: () => void
  estimate: ReturnType<typeof calcEstimate>
}) {
  const recOptions = ['2', '3', '4', '5', '6+']

  return (
    <div>
      <div style={{ marginBottom: 32 }}>
        <label className="lab">Superficie construida · {data.m2} m²</label>
        <input type="range" min={80} max={1500} value={data.m2}
          onChange={e => onChange('m2', Number(e.target.value))}
          style={{ width: '100%', marginTop: 12 }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-sans)', fontSize: 11, color: 'var(--color-body)', marginTop: 4 }}>
          <span>80 m²</span><span>1,500 m²</span>
        </div>
      </div>

      <div style={{ marginBottom: 32 }}>
        <label className="lab">Recámaras</label>
        <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
          {recOptions.map(r => (
            <button key={r} type="button" onClick={() => onChange('recamaras', r)} style={{
              width: 52, height: 52, border: '1px solid var(--color-hairline)', cursor: 'pointer',
              background: data.recamaras === r ? 'var(--ink)' : 'transparent',
              color: data.recamaras === r ? 'var(--bg)' : 'var(--ink)',
              fontFamily: 'var(--font-display)', fontSize: 22, borderRadius: 2,
            }}>{r}</button>
          ))}
        </div>
      </div>

      <div style={{ marginBottom: 40 }}>
        <label className="lab">Año de construcción · {data.anio}</label>
        <input type="range" min={1970} max={2025} value={data.anio}
          onChange={e => onChange('anio', Number(e.target.value))}
          style={{ width: '100%', marginTop: 12 }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-sans)', fontSize: 11, color: 'var(--color-body)', marginTop: 4 }}>
          <span>1970</span><span>2025</span>
        </div>
      </div>

      {/* Estimate preview */}
      <div style={{ background: 'var(--bg-2)', border: '1px solid var(--color-hairline)', padding: '28px 32px', marginBottom: 32 }}>
        <div className="kicker" style={{ marginBottom: 16 }}>Estimación preliminar</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
          <div>
            <div style={{ fontFamily: 'var(--font-sans)', fontSize: 11, color: 'var(--color-body)', marginBottom: 4 }}>RANGO ESTIMADO USD</div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 36, fontWeight: 400 }}>
              {fmt(estimate.rangeMin)} – {fmt(estimate.rangeMax)}
            </div>
          </div>
          <div>
            <div style={{ fontFamily: 'var(--font-sans)', fontSize: 11, color: 'var(--color-body)', marginBottom: 4 }}>ESTIMADO MXN (×18.5)</div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 36, fontWeight: 400 }}>
              {fmt(estimate.midMXN)}
            </div>
          </div>
        </div>
        <p style={{ fontFamily: 'var(--font-sans)', fontSize: 12, color: 'var(--color-body)', marginTop: 16 }}>
          Estimación referencial basada en comparables de la zona. Sol revisará los datos y preparará un reporte detallado.
        </p>
      </div>

      <div style={{ display: 'flex', gap: 12 }}>
        <button className="btn ghost" onClick={onBack}>← Atrás</button>
        <button className="btn lg" onClick={onNext} style={{ flex: 1, justifyContent: 'center' }}>
          Recibir reporte detallado <span className="arrow">→</span>
        </button>
      </div>
    </div>
  )
}

// ── Step 3 ─────────────────────────────────────────────────────────────────
function Step3({ onBack, estimate, step1, step2 }: {
  onBack: () => void
  estimate: ReturnType<typeof calcEstimate>
  step1: { zona: string; tipo: string; condicion: string }
  step2: { m2: number; recamaras: string; anio: number }
}) {
  const [form, setForm] = useState({ nombre: '', correo: '', telefono: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')

    const res = await fetch('/api/valuacion', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        nombre: form.nombre,
        correo: form.correo,
        telefono: form.telefono,
        zona: step1.zona,
        tipo_propiedad: step1.tipo,
        condicion: step1.condicion,
        superficie_m2: step2.m2,
        recamaras: step2.recamaras === '6+' ? 6 : Number(step2.recamaras),
        anio_construccion: step2.anio,
        estimado_usd: estimate.midUSD,
        estimado_mxn: estimate.midMXN,
        rango_min: estimate.rangeMin,
        rango_max: estimate.rangeMax,
      }),
    })

    if (res.ok) {
      setSubmitted(true)
    } else {
      setError('Hubo un problema. Por favor intenta de nuevo.')
    }
    setLoading(false)
  }

  if (submitted) {
    return (
      <div style={{ padding: '40px 0' }}>
        <div className="kicker">Solicitud enviada</div>
        <h3 className="h-2" style={{ marginTop: 16, marginBottom: 16 }}>
          Gracias, {form.nombre}.<br /><em>Sol preparará tu reporte.</em>
        </h3>
        <p className="body">
          Recibirás el análisis detallado de tu propiedad en {step1.zona} en las próximas horas.
        </p>
        <div style={{ marginTop: 24, padding: 20, background: 'var(--bg-2)', border: '1px solid var(--color-hairline)' }}>
          <div style={{ fontFamily: 'var(--font-sans)', fontSize: 11, color: 'var(--color-body)', marginBottom: 8 }}>TU ESTIMACIÓN PRELIMINAR</div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 32 }}>{fmt(estimate.rangeMin)} – {fmt(estimate.rangeMax)} USD</div>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit}>
      {/* Estimación en la parte superior del paso 3 */}
      <div style={{ background: 'var(--bg-2)', border: '1px solid var(--color-hairline)', padding: '24px 28px', marginBottom: 32 }}>
        <div className="kicker" style={{ marginBottom: 12 }}>Tu estimación preliminar</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          <div>
            <div style={{ fontFamily: 'var(--font-sans)', fontSize: 10, color: 'var(--color-body)', marginBottom: 4, letterSpacing: '0.1em', textTransform: 'uppercase' }}>Rango USD</div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 400, lineHeight: 1.1 }}>
              {fmt(estimate.rangeMin)} – {fmt(estimate.rangeMax)}
            </div>
          </div>
          <div>
            <div style={{ fontFamily: 'var(--font-sans)', fontSize: 10, color: 'var(--color-body)', marginBottom: 4, letterSpacing: '0.1em', textTransform: 'uppercase' }}>Estimado MXN</div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 400, lineHeight: 1.1 }}>
              {fmt(estimate.midMXN)}
            </div>
          </div>
        </div>
        <p style={{ fontFamily: 'var(--font-sans)', fontSize: 11, color: 'var(--color-body)', marginTop: 12 }}>
          Completa tus datos para recibir el reporte detallado con comparables reales.
        </p>
      </div>

      <div style={{ marginBottom: 28 }}>
        <label className="lab">Nombre</label>
        <input className="field-line" required value={form.nombre} onChange={e => setForm({ ...form, nombre: e.target.value })} />
      </div>
      <div style={{ marginBottom: 28 }}>
        <label className="lab">Correo electrónico</label>
        <input className="field-line" type="email" required value={form.correo} onChange={e => setForm({ ...form, correo: e.target.value })} />
      </div>
      <div style={{ marginBottom: 36 }}>
        <label className="lab">Teléfono · WhatsApp</label>
        <input className="field-line" value={form.telefono} onChange={e => setForm({ ...form, telefono: e.target.value })} />
      </div>

      {error && <p style={{ color: '#c00', marginBottom: 16, fontFamily: 'var(--font-sans)', fontSize: 14 }}>{error}</p>}

      <div style={{ display: 'flex', gap: 12 }}>
        <button type="button" className="btn ghost" onClick={onBack}>← Atrás</button>
        <button className="btn lg" type="submit" disabled={loading} style={{ flex: 1, justifyContent: 'center', opacity: loading ? 0.6 : 1 }}>
          {loading ? 'Enviando…' : 'Recibir reporte completo'} {!loading && <span className="arrow">→</span>}
        </button>
      </div>
    </form>
  )
}

// ── Main page ──────────────────────────────────────────────────────────────
export default function QuieroVenderPage() {
  const [step, setStep] = useState(1)
  const [step1Data, setStep1Data] = useState({ zona: '', tipo: '', condicion: '' })
  const [step2Data, setStep2Data] = useState({ m2: 300, recamaras: '4', anio: 2010 })

  const estimate = calcEstimate(
    step1Data.zona || 'Bosques de las Lomas',
    step1Data.tipo || 'Casa',
    step1Data.condicion || 'Buen estado',
    step2Data.m2,
    step2Data.anio,
  )

  const steps = [
    { n: 1, label: 'Tu propiedad' },
    { n: 2, label: 'Tamaño y antigüedad' },
    { n: 3, label: 'Recibir reporte' },
  ]

  return (
    <>
      <Nav />

      {/* Hero */}
      <section style={{ position: 'relative', height: 'min(70vh, 680px)', minHeight: 480, overflow: 'hidden', background: 'var(--ink)' }}>
        <div style={{ position: 'absolute', inset: 0 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/sellers-hero.jpg" alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'saturate(1.05) brightness(0.55)' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(115deg, rgba(20,22,21,.78) 0%, rgba(20,22,21,.3) 100%)' }} />
        </div>
        <div className="page wrap" style={{ position: 'relative', zIndex: 2, height: '100%', display: 'flex', alignItems: 'flex-end', paddingBottom: 80, color: '#fff' }}>
          <div>
            <div style={{ fontFamily: 'var(--font-sans)', fontSize: 11, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'rgba(255,255,255,.85)', marginBottom: 28 }}>
              — Para propietarios
            </div>
            <h1 className="h-display" style={{ color: '#fff', margin: 0, fontSize: 'clamp(48px, 8vw, 112px)' }}>
              Vende tu casa<br /><em style={{ color: '#fff' }}>como debe venderse.</em>
            </h1>
          </div>
        </div>
      </section>

      {/* Valuation tool */}
      <section style={{ padding: 'clamp(64px, 8vw, 120px) 0' }}>
        <div className="page wrap">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: 'clamp(40px, 6vw, 96px)', alignItems: 'start' }} className="grid-2">

            {/* Left: info */}
            <div style={{ position: 'sticky', top: 100 }}>
              <div className="kicker">Valuación instantánea</div>
              <h2 className="h-1" style={{ marginTop: 20, marginBottom: 40 }}>
                ¿Cuánto vale<br /><em>tu propiedad hoy?</em>
              </h2>
              <div style={{ marginTop: 40, display: 'flex', flexDirection: 'column', gap: 0 }}>
                {steps.map(s => (
                  <div key={s.n} style={{ display: 'flex', gap: 20, alignItems: 'flex-start', padding: '18px 0', borderTop: '1px solid var(--color-hairline)' }}>
                    <div style={{
                      width: 36, height: 36, borderRadius: '50%', flexShrink: 0,
                      background: step >= s.n ? 'var(--ink)' : 'transparent',
                      border: step >= s.n ? 'none' : '1px solid var(--color-hairline)',
                      color: step >= s.n ? '#fff' : 'var(--color-body)',
                      display: 'grid', placeItems: 'center',
                      fontFamily: 'var(--font-sans)', fontSize: 13, fontWeight: 700,
                      transition: 'all .2s',
                    }}>{s.n}</div>
                    <div style={{ paddingTop: 6 }}>
                      <div style={{ fontFamily: 'var(--font-sans)', fontSize: 13, fontWeight: 700, color: step === s.n ? 'var(--ink)' : 'var(--color-body)' }}>{s.label}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: wizard */}
            <div style={{ border: '1px solid var(--color-hairline)', padding: 'clamp(24px, 4vw, 48px)' }}>
              <div style={{ marginBottom: 32 }}>
                <div style={{ fontFamily: 'var(--font-sans)', fontSize: 11, color: 'var(--color-body)', letterSpacing: '0.14em', textTransform: 'uppercase' }}>
                  Paso {step} de 3
                </div>
                <h3 className="h-3" style={{ marginTop: 8 }}>
                  {steps[step - 1].label}
                </h3>
              </div>

              {step === 1 && (
                <Step1
                  data={step1Data}
                  onChange={(k, v) => setStep1Data(prev => ({ ...prev, [k]: v }))}
                  onNext={() => setStep(2)}
                />
              )}
              {step === 2 && (
                <Step2
                  data={step2Data}
                  onChange={(k, v) => setStep2Data(prev => ({ ...prev, [k]: v as number }))}
                  onNext={() => setStep(3)}
                  onBack={() => setStep(1)}
                  estimate={estimate}
                />
              )}
              {step === 3 && (
                <Step3
                  onBack={() => setStep(2)}
                  estimate={estimate}
                  step1={step1Data}
                  step2={step2Data}
                />
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Process block */}
      <section style={{ background: 'var(--bg-2)', padding: 'clamp(64px, 8vw, 120px) 0', borderTop: '1px solid var(--color-hairline)' }}>
        <div className="page wrap">
          <div className="kicker" style={{ textAlign: 'center', marginBottom: 48 }}>Así funciona</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'clamp(16px, 3vw, 40px)' }} className="process-grid">
            {[
              { n: '01', title: 'Valuación digital', desc: 'Completas el formulario y obtienes una estimación preliminar basada en comparables de la zona.' },
              { n: '02', title: 'Análisis de Sol', desc: 'Sol revisa tu propiedad personalmente y prepara un análisis detallado con precio sugerido de salida.' },
              { n: '03', title: 'Estrategia de venta', desc: 'Definimos juntos la mejor estrategia: timing, precio, presentación y canales de difusión.' },
              { n: '04', title: 'Cierre exitoso', desc: 'Acompañamiento completo hasta la firma notarial. Sin surpresas, con total transparencia.' },
            ].map(item => (
              <div key={item.n} style={{ padding: 'clamp(20px, 3vw, 32px)', borderTop: '2px solid var(--ink)' }}>
                <div style={{ fontFamily: 'var(--font-sans)', fontSize: 11, fontWeight: 700, letterSpacing: '0.16em', color: 'var(--color-body)', marginBottom: 16 }}>{item.n}</div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 400, marginBottom: 12 }}>{item.title}</h3>
                <p style={{ fontFamily: 'var(--font-serif)', fontSize: 15, lineHeight: 1.6, color: 'var(--color-body)' }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
        <style>{`@media (max-width: 900px) { .process-grid { grid-template-columns: 1fr 1fr !important; } } @media (max-width: 600px) { .process-grid { grid-template-columns: 1fr !important; } }`}</style>
      </section>

      {/* FAQ */}
      <section style={{ padding: 'clamp(64px, 8vw, 120px) 0' }}>
        <div className="page wrap" style={{ maxWidth: 800 }}>
          <div className="kicker" style={{ marginBottom: 40 }}>Preguntas frecuentes</div>
          {[
            ['¿Cuánto tiempo tarda en venderse una propiedad en el poniente?', 'En promedio, las propiedades bien valuadas y presentadas en Bosques, Lomas e Interlomas se venden en 60–120 días. Las mejor posicionadas pueden cerrar en menos de 30 días.'],
            ['¿Cuál es tu comisión?', 'La comisión estándar es del 3% + IVA del precio final de venta. Esta incluye valuación, fotografía profesional, difusión en todos los portales y acompañamiento completo hasta el cierre.'],
            ['¿Tengo que firmar exclusiva?', 'Trabajo en exclusiva durante los primeros 90 días para garantizar la mejor estrategia de marketing. Después, evaluamos juntos cómo continuar.'],
            ['¿Puedo vender aunque tenga hipoteca?', 'Sí. Es muy común. Con el proceso de venta correcto, la hipoteca se liquida al momento del cierre notarial con los recursos del comprador.'],
          ].map(([q, a], i) => (
            <FAQItem key={i} q={q} a={a} />
          ))}
        </div>
      </section>

      <Footer />
      <WhatsApp />
    </>
  )
}

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div style={{ borderTop: '1px solid var(--color-hairline)' }}>
      <button onClick={() => setOpen(!open)} style={{
        width: '100%', padding: '22px 0', display: 'flex', justifyContent: 'space-between',
        alignItems: 'center', background: 'transparent', border: 0, cursor: 'pointer',
        textAlign: 'left', gap: 16,
      }}>
        <span style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 400 }}>{q}</span>
        <span style={{ fontSize: 22, color: 'var(--color-body)', flexShrink: 0, transition: 'transform .2s', transform: open ? 'rotate(45deg)' : 'none' }}>+</span>
      </button>
      {open && (
        <p style={{ paddingBottom: 24, fontFamily: 'var(--font-serif)', fontSize: 16, lineHeight: 1.6, color: 'var(--color-body)', margin: 0 }}>
          {a}
        </p>
      )}
    </div>
  )
}
