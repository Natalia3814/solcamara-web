'use client'
import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'

type LeadContacto = {
  id: number
  nombre: string
  correo: string
  telefono: string | null
  presupuesto: string | null
  mensaje: string | null
  horario_llamada: string | null
  fecha_envio: string
}

type LeadValuacion = {
  id: number
  nombre: string
  correo: string
  telefono: string | null
  zona: string
  tipo_propiedad: string
  condicion: string
  superficie_m2: number
  recamaras: number
  anio_construccion: number
  estimado_usd: number
  estimado_mxn: number
  rango_min: number
  rango_max: number
  estado: string
  fecha_envio: string
}

function fmt(n: number) {
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(2).replace(/\.?00$/, '')}M`
  return `$${(n / 1000).toFixed(0)}K`
}

function fmtDate(d: string) {
  return new Date(d).toLocaleDateString('es-MX', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })
}

function downloadCSV(data: Record<string, unknown>[], filename: string) {
  if (!data.length) return
  const keys = Object.keys(data[0])
  const rows = [keys.join(','), ...data.map(row => keys.map(k => JSON.stringify(row[k] ?? '')).join(','))]
  const blob = new Blob([rows.join('\n')], { type: 'text/csv' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url; a.download = filename; a.click()
  URL.revokeObjectURL(url)
}

const PASSWORD = process.env.NEXT_PUBLIC_ADMIN_PASSWORD || 'solcamara2026'

export default function AdminPage() {
  const [authed, setAuthed] = useState(false)
  const [pw, setPw] = useState('')
  const [tab, setTab] = useState<'contacto' | 'valuacion'>('contacto')
  const [contactos, setContactos] = useState<LeadContacto[]>([])
  const [valuaciones, setValuaciones] = useState<LeadValuacion[]>([])
  const [loading, setLoading] = useState(false)
  const [expanded, setExpanded] = useState<number | null>(null)

  useEffect(() => {
    if (!authed) return
    setLoading(true)
    Promise.all([
      supabase.from('leads_contacto').select('*').order('fecha_envio', { ascending: false }),
      supabase.from('leads_valuacion').select('*').order('fecha_envio', { ascending: false }),
    ]).then(([r1, r2]) => {
      if (r1.data) setContactos(r1.data as LeadContacto[])
      if (r2.data) setValuaciones(r2.data as LeadValuacion[])
      setLoading(false)
    })
  }, [authed])

  if (!authed) {
    return (
      <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', background: 'var(--bg-2)' }}>
        <div style={{ width: 360, padding: 40, background: '#fff', border: '1px solid var(--color-hairline)' }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 28, marginBottom: 8 }}>Sol Cámara</div>
          <div className="kicker" style={{ marginBottom: 32 }}>Panel de leads</div>
          <label className="lab">Contraseña</label>
          <input
            type="password" className="field-line" value={pw}
            onChange={e => setPw(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && pw === PASSWORD && setAuthed(true)}
            autoFocus
          />
          <button className="btn lg" style={{ width: '100%', marginTop: 24, justifyContent: 'center' }}
            onClick={() => pw === PASSWORD ? setAuthed(true) : alert('Contraseña incorrecta')}>
            Entrar →
          </button>
        </div>
      </div>
    )
  }

  const TabBtn = ({ id, label, count }: { id: typeof tab; label: string; count: number }) => (
    <button onClick={() => setTab(id)} style={{
      height: 40, padding: '0 20px', border: 0, cursor: 'pointer',
      background: tab === id ? 'var(--ink)' : 'transparent',
      color: tab === id ? '#fff' : 'var(--ink)',
      fontFamily: 'var(--font-sans)', fontSize: 13, fontWeight: 700,
    }}>
      {label} <span style={{ opacity: 0.6 }}>({count})</span>
    </button>
  )

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-2)' }}>
      {/* Header */}
      <div style={{ background: '#fff', borderBottom: '1px solid var(--color-hairline)', padding: '16px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 22 }}>Sol Cámara · Leads</div>
          <div className="small">{contactos.length + valuaciones.length} leads en total · actualizado ahora</div>
        </div>
        <button className="btn ghost" style={{ height: 36, fontSize: 13 }} onClick={() => setAuthed(false)}>Salir</button>
      </div>

      <div style={{ padding: 32 }}>
        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 32 }}>
          {[
            { label: 'Total leads', value: contactos.length + valuaciones.length },
            { label: 'Contactos', value: contactos.length },
            { label: 'Valuaciones', value: valuaciones.length },
            { label: 'Valuaciones pendientes', value: valuaciones.filter(v => v.estado === 'pendiente').length },
          ].map(s => (
            <div key={s.label} style={{ background: '#fff', border: '1px solid var(--color-hairline)', padding: '20px 24px' }}>
              <div className="kicker" style={{ color: 'var(--color-body)', marginBottom: 8 }}>{s.label}</div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 40, fontWeight: 400 }}>{s.value}</div>
            </div>
          ))}
        </div>

        {/* Tabs + export */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <div style={{ display: 'flex', border: '1px solid var(--color-hairline)', background: '#fff' }}>
            <TabBtn id="contacto" label="Contactos" count={contactos.length} />
            <TabBtn id="valuacion" label="Valuaciones" count={valuaciones.length} />
          </div>
          <button className="btn ghost" style={{ height: 36, fontSize: 12 }}
            onClick={() => {
              if (tab === 'contacto') downloadCSV(contactos as unknown as Record<string, unknown>[], 'leads_contacto.csv')
              else downloadCSV(valuaciones as unknown as Record<string, unknown>[], 'leads_valuacion.csv')
            }}>
            Exportar CSV ↓
          </button>
        </div>

        {/* Table */}
        {loading ? (
          <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--color-body)' }}>Cargando…</div>
        ) : tab === 'contacto' ? (
          <div style={{ background: '#fff', border: '1px solid var(--color-hairline)' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid var(--ink)' }}>
                  {['Fecha', 'Nombre', 'Correo', 'Teléfono', 'Presupuesto', 'Horario', 'Mensaje'].map(h => (
                    <th key={h} style={{ padding: '12px 16px', textAlign: 'left', fontFamily: 'var(--font-sans)', fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {contactos.length === 0 && (
                  <tr><td colSpan={7} style={{ textAlign: 'center', padding: '40px 0', color: 'var(--color-body)' }}>Sin leads aún</td></tr>
                )}
                {contactos.map(c => (
                  <tr key={c.id} style={{ borderBottom: '1px solid var(--color-hairline)', cursor: 'pointer' }}
                    onClick={() => setExpanded(expanded === c.id ? null : c.id)}>
                    <td style={{ padding: '14px 16px', fontFamily: 'var(--font-sans)', fontSize: 12, color: 'var(--color-body)' }}>{fmtDate(c.fecha_envio)}</td>
                    <td style={{ padding: '14px 16px', fontWeight: 600 }}>{c.nombre}</td>
                    <td style={{ padding: '14px 16px' }}><a href={`mailto:${c.correo}`} style={{ color: 'var(--color-link)' }}>{c.correo}</a></td>
                    <td style={{ padding: '14px 16px' }}>{c.telefono ? <a href={`tel:${c.telefono}`}>{c.telefono}</a> : '—'}</td>
                    <td style={{ padding: '14px 16px', fontFamily: 'var(--font-sans)', fontSize: 12 }}>{c.presupuesto || '—'}</td>
                    <td style={{ padding: '14px 16px', fontFamily: 'var(--font-sans)', fontSize: 12 }}>{c.horario_llamada || '—'}</td>
                    <td style={{ padding: '14px 16px', maxWidth: 200 }}>
                      <div style={{ fontFamily: 'var(--font-sans)', fontSize: 12, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {c.mensaje || '—'}
                      </div>
                      {expanded === c.id && c.mensaje && (
                        <div style={{ marginTop: 8, fontSize: 13, fontFamily: 'var(--font-serif)', lineHeight: 1.5, whiteSpace: 'pre-wrap' }}>{c.mensaje}</div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div style={{ background: '#fff', border: '1px solid var(--color-hairline)' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid var(--ink)' }}>
                  {['Fecha', 'Nombre', 'Contacto', 'Zona', 'Tipo', 'M²', 'Rec', 'Año', 'Estimado USD', 'Estado'].map(h => (
                    <th key={h} style={{ padding: '12px 16px', textAlign: 'left', fontFamily: 'var(--font-sans)', fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {valuaciones.length === 0 && (
                  <tr><td colSpan={10} style={{ textAlign: 'center', padding: '40px 0', color: 'var(--color-body)' }}>Sin valuaciones aún</td></tr>
                )}
                {valuaciones.map(v => (
                  <tr key={v.id} style={{ borderBottom: '1px solid var(--color-hairline)' }}>
                    <td style={{ padding: '14px 16px', fontFamily: 'var(--font-sans)', fontSize: 12, color: 'var(--color-body)' }}>{fmtDate(v.fecha_envio)}</td>
                    <td style={{ padding: '14px 16px', fontWeight: 600 }}>{v.nombre}</td>
                    <td style={{ padding: '14px 16px' }}>
                      <div><a href={`mailto:${v.correo}`} style={{ color: 'var(--color-link)', fontSize: 13 }}>{v.correo}</a></div>
                      {v.telefono && <div style={{ fontSize: 12, color: 'var(--color-body)' }}>{v.telefono}</div>}
                    </td>
                    <td style={{ padding: '14px 16px', fontFamily: 'var(--font-sans)', fontSize: 12 }}>{v.zona}</td>
                    <td style={{ padding: '14px 16px', fontFamily: 'var(--font-sans)', fontSize: 12 }}>{v.tipo_propiedad}</td>
                    <td style={{ padding: '14px 16px', fontFamily: 'var(--font-sans)', fontSize: 12 }}>{v.superficie_m2}</td>
                    <td style={{ padding: '14px 16px', fontFamily: 'var(--font-sans)', fontSize: 12 }}>{v.recamaras}</td>
                    <td style={{ padding: '14px 16px', fontFamily: 'var(--font-sans)', fontSize: 12 }}>{v.anio_construccion}</td>
                    <td style={{ padding: '14px 16px' }}>
                      <div style={{ fontFamily: 'var(--font-display)', fontSize: 18 }}>{fmt(v.estimado_usd)}</div>
                      <div style={{ fontSize: 11, color: 'var(--color-body)' }}>{fmt(v.rango_min)} – {fmt(v.rango_max)}</div>
                    </td>
                    <td style={{ padding: '14px 16px' }}>
                      <span style={{
                        display: 'inline-block', padding: '4px 10px',
                        background: v.estado === 'pendiente' ? '#fff3cd' : '#d4edda',
                        color: v.estado === 'pendiente' ? '#856404' : '#155724',
                        fontFamily: 'var(--font-sans)', fontSize: 11, fontWeight: 700,
                        letterSpacing: '0.08em', textTransform: 'uppercase',
                      }}>{v.estado}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
