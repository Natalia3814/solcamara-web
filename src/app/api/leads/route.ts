import { NextRequest, NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { nombre, correo, telefono, presupuesto, mensaje, horario_llamada } = body

    if (!nombre || !correo) {
      return NextResponse.json({ error: 'Nombre y correo son requeridos' }, { status: 400 })
    }

    const supabase = createServiceClient()
    const { error } = await supabase.from('leads_contacto').insert({
      nombre,
      correo,
      telefono: telefono || null,
      presupuesto: presupuesto || null,
      mensaje: mensaje || null,
      horario_llamada: horario_llamada || null,
      fecha_envio: new Date().toISOString(),
    })

    if (error) {
      console.error('Supabase error:', error)
      return NextResponse.json({ error: 'Error al guardar' }, { status: 500 })
    }

    return NextResponse.json({ ok: true })
  } catch (e) {
    console.error(e)
    return NextResponse.json({ error: 'Error interno' }, { status: 500 })
  }
}
