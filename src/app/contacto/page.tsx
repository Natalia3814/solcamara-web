'use client'
import { useState } from 'react'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import WhatsApp from '@/components/WhatsApp'

type Form = {
  nombre: string
  correo: string
  telefono: string
  presupuesto: string
  presupuesto_otro: string
  mensaje: string
  horario_llamada: string
}

const BUDGET_OPTIONS = [
  { value: '', label: '—' },
  { value: '$1M–$2M USD', label: '$1M – $2M USD' },
  { value: '$2M–$5M USD', label: '$2M – $5M USD' },
  { value: '$5M–$10M USD', label: '$5M – $10M USD' },
  { value: '$10M+ USD', label: '$10M+ USD' },
  { value: 'otro', label: 'Otro / escribir monto' },
]

const DAYS = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb']
const SLOTS = ['09:00', '11:00', '13:00', '16:00']

export default function ContactoPage() {
  const [form, setForm] = useState<Form>({
    nombre: '', correo: '', telefono: '', presupuesto: '',
    presupuesto_otro: '', mensaje: '', horario_llamada: '',
  })
  const [day, setDay] = useState<number | null>(null)
  const [time, setTime] = useState<string | null>(null)
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const today = new Date()
  const dayDates = DAYS.map((l, i) => {
    const d = new Date(today)
    d.setDate(today.getDate() + i + 1)
    return { label: l, date: d.getDate() }
  })

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')

    const horario = day !== null && time
      ? `${dayDates[day].label} ${dayDates[day].date} a las ${time}`
      : ''

    const presupuestoFinal = form.presupuesto === 'otro'
      ? form.presupuesto_otro || 'Otro'
      : form.presupuesto

    const res = await fetch('/api/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        nombre: form.nombre,
        correo: form.correo,
        telefono: form.telefono,
        presupuesto: presupuestoFinal,
        mensaje: form.mensaje,
        horario_llamada: horario,
      }),
    })

    if (res.ok) {
      setSubmitted(true)
    } else {
      setError('Hubo un problema al enviar. Por favor intenta de nuevo.')
    }
    setLoading(false)
  }

  return (
    <>
      <Nav />

      <section style={{ paddingTop: 144, paddingBottom: 64 }}>
        <div className="page wrap">
          <div style={{ maxWidth: 1080 }}>
            <div className="kicker">Conversemos</div>
            <h1 className="h-display" style={{ marginTop: 24, marginBottom: 24 }}>
              Una sola conversación<br />para empezar bien.
            </h1>
          </div>
        </div>
      </section>

      <section style={{ paddingBottom: 96 }}>
        <div className="page wrap">
          <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 'clamp(40px, 6vw, 96px)', alignItems: 'start' }} className="grid-2">

            {/* Form */}
            <div>
              {!submitted ? (
                <form onSubmit={handleSubmit}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28, marginBottom: 28 }} className="grid-2">
                    <div>
                      <label className="lab">Nombre</label>
                      <input className="field-line" required value={form.nombre}
                        onChange={e => setForm({ ...form, nombre: e.target.value })} />
                    </div>
                    <div>
                      <label className="lab">Correo electrónico</label>
                      <input className="field-line" type="email" required value={form.correo}
                        onChange={e => setForm({ ...form, correo: e.target.value })} />
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28, marginBottom: 28 }} className="grid-2">
                    <div>
                      <label className="lab">Teléfono · WhatsApp</label>
                      <input className="field-line" value={form.telefono}
                        onChange={e => setForm({ ...form, telefono: e.target.value })} />
                    </div>
                    <div>
                      <label className="lab">Presupuesto</label>
                      <select className="field-line" value={form.presupuesto}
                        onChange={e => setForm({ ...form, presupuesto: e.target.value })}
                        style={{ cursor: 'pointer' }}>
                        {BUDGET_OPTIONS.map(o => (
                          <option key={o.value} value={o.value}>{o.label}</option>
                        ))}
                      </select>
                      {form.presupuesto === 'otro' && (
                        <input className="field-line" style={{ marginTop: 8 }}
                          placeholder="Ej. $3.5M USD o $65M MXN"
                          value={form.presupuesto_otro}
                          onChange={e => setForm({ ...form, presupuesto_otro: e.target.value })} />
                      )}
                    </div>
                  </div>

                  <div style={{ marginBottom: 32 }}>
                    <label className="lab">Cuéntame brevemente</label>
                    <textarea className="field-area" rows={4} value={form.mensaje}
                      onChange={e => setForm({ ...form, mensaje: e.target.value })}
                      placeholder="Lo que buscas, cuándo, dónde…" />
                  </div>

                  {/* Scheduler */}
                  <div style={{ background: 'var(--bg-2)', padding: 24, marginBottom: 32, border: '1px solid var(--color-hairline)' }}>
                    <div className="kicker">Agendar llamada (opcional)</div>
                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 400, marginTop: 8, marginBottom: 18 }}>
                      30 minutos · llamada o videollamada
                    </h3>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 6, marginBottom: 18 }}>
                      {dayDates.map((d, i) => (
                        <button key={i} type="button" onClick={() => setDay(i === day ? null : i)} style={{
                          padding: '14px 8px', border: '1px solid var(--color-hairline)', cursor: 'pointer',
                          background: day === i ? 'var(--ink)' : 'var(--bg)',
                          color: day === i ? 'var(--bg)' : 'var(--ink)',
                          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
                          fontFamily: 'var(--font-sans)', fontSize: 11, letterSpacing: '0.08em', textTransform: 'uppercase',
                        }}>
                          <span>{d.label}</span>
                          <span style={{ fontFamily: 'var(--font-display)', fontSize: 22, letterSpacing: 0 }}>{d.date}</span>
                        </button>
                      ))}
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 6 }}>
                      {SLOTS.map(s => (
                        <button key={s} type="button" onClick={() => setTime(s === time ? null : s)} style={{
                          padding: '12px 8px', border: '1px solid var(--color-hairline)', cursor: 'pointer',
                          background: time === s ? 'var(--ink)' : 'var(--bg)',
                          color: time === s ? 'var(--bg)' : 'var(--ink)',
                          fontFamily: 'var(--font-sans)', fontSize: 12,
                        }}>{s}</button>
                      ))}
                    </div>
                  </div>

                  {error && (
                    <p style={{ color: '#c00', marginBottom: 16, fontFamily: 'var(--font-sans)', fontSize: 14 }}>{error}</p>
                  )}

                  <button className="btn lg" type="submit" disabled={loading} style={{ width: '100%', justifyContent: 'center', opacity: loading ? 0.6 : 1 }}>
                    {loading ? 'Enviando…' : 'Enviar mensaje'} {!loading && <span className="arrow">→</span>}
                  </button>
                  <p className="tiny" style={{ marginTop: 18, color: 'var(--color-body)', textAlign: 'center' }}>
                    Suelo responder en menos de 30 minutos durante horario hábil. Tu información es privada y nunca se comparte.
                  </p>
                </form>
              ) : (
                <div style={{ padding: '60px 0' }}>
                  <div className="kicker">Recibido</div>
                  <h2 className="h-1" style={{ marginTop: 16, marginBottom: 24 }}>
                    Gracias, {form.nombre || '—'}.<br /><em>Te escribo en breve.</em>
                  </h2>
                  <p className="body">
                    {day !== null && time
                      ? `Reservé el horario del ${dayDates[day].label} ${dayDates[day].date} a las ${time}. Recibirás confirmación en tu correo.`
                      : 'Me pondré en contacto contigo a la brevedad.'}
                  </p>
                  <a href="/" className="btn ghost" style={{ marginTop: 32, display: 'inline-flex' }}>
                    Volver al inicio
                  </a>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <aside style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
              <div className="plate" style={{ aspectRatio: '522/359' }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/sol-portrait.jpg" alt="Sol Cámara" />
                <span className="caption">SOL CÁMARA · CDMX</span>
              </div>

              <div>
                <div className="kicker">Directo</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 14 }}>
                  <a href="https://wa.me/5215579254390" target="_blank" rel="noreferrer"
                    style={{ fontFamily: 'var(--font-display)', fontSize: 22, color: 'var(--ink)', borderBottom: '1px solid var(--color-hairline)', paddingBottom: 12, display: 'block' }}>
                    +52 55 7925 4390
                  </a>
                  <a href="mailto:sol@solcamara.mx"
                    style={{ fontFamily: 'var(--font-display)', fontSize: 22, color: 'var(--ink)', borderBottom: '1px solid var(--color-hairline)', paddingBottom: 12, display: 'block' }}>
                    sol@solcamara.mx
                  </a>
                </div>
              </div>

              <div>
                <div className="kicker">Horario</div>
                <table style={{ width: '100%', marginTop: 14, borderCollapse: 'collapse', fontSize: 14 }}>
                  <tbody>
                    {[['Lun – Vie', '09:00 – 19:00'], ['Sáb', '10:00 – 14:00'], ['Dom', 'Con cita']].map(([d, h], i) => (
                      <tr key={i} style={{ borderTop: i === 0 ? '1px solid var(--color-hairline)' : 'none', borderBottom: '1px solid var(--color-hairline)' }}>
                        <td style={{ padding: '10px 0', color: 'var(--color-body)' }}>{d}</td>
                        <td style={{ padding: '10px 0', textAlign: 'right', fontFamily: 'var(--font-sans)', fontSize: 12 }}>{h}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsApp />
    </>
  )
}
