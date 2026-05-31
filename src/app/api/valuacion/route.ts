import { NextRequest, NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const {
      nombre, correo, telefono,
      zona, tipo_propiedad, condicion,
      superficie_m2, recamaras, anio_construccion,
      estimado_usd, estimado_mxn, rango_min, rango_max,
    } = body

    if (!nombre || !correo) {
      return NextResponse.json({ error: 'Nombre y correo son requeridos' }, { status: 400 })
    }

    const supabase = createServiceClient()
    const { error } = await supabase.from('leads_valuacion').insert({
      nombre,
      correo,
      telefono: telefono || null,
      zona,
      tipo_propiedad,
      condicion,
      superficie_m2: Number(superficie_m2),
      recamaras: Number(recamaras),
      anio_construccion: Number(anio_construccion),
      estimado_usd: Number(estimado_usd),
      estimado_mxn: Number(estimado_mxn),
      rango_min: Number(rango_min),
      rango_max: Number(rango_max),
      estado: 'pendiente',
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
