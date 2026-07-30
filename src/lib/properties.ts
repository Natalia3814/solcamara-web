export type Property = {
  id: string
  code: string
  name: string
  loc: string
  tag: string
  status: 'new' | 'available' | 'reserved' | 'sold'
  img: string
  gallery: string[]
  price: number
  br: number
  ba: number
  m2: number
  lot: number
  year: number
  view: string
  style: string
}

const p = (id: string, file: string) => `/propiedades/${id}/${file}`
const g = (id: string, files: string[]) => files.map(f => p(id, f))
const seq = (n: number, prefix: string, ext: string) =>
  Array.from({ length: n }, (_, i) => `${prefix}_${String(i + 1).padStart(2, '0')}.${ext}`)

export const PROPERTIES: Property[] = [
  {
    // EB-TV2639 | RCV649563 | Fuente del Pescador 42, Lomas de Tecamachalco
    id: 'sc-r01', code: 'SC-R01',
    name: 'Casa Fuente del Pescador',
    loc: 'Lomas de Tecamachalco',
    tag: 'residencia', status: 'available',
    img: p('sc-r01', 'pescador_20.jpg'),
    gallery: g('sc-r01', seq(20, 'pescador', 'jpg')),
    price: 16530000, br: 3, ba: 3, m2: 622, lot: 339, year: 2000,
    view: 'Jardín y chimenea', style: 'Clásico',
  },
  {
    // Sin EB | Prolongación Vista Hermosa, Santa Fe (datos del reporte jun-2025)
    id: 'sc-r02', code: 'SC-R02',
    name: 'Departamento Vista Hermosa',
    loc: 'Santa Fe, Cuajimalpa',
    tag: 'departamento', status: 'available',
    img: p('sc-r02', 'foto_02.jpg'),
    gallery: g('sc-r02', [
      ...seq(16, 'foto', 'jpg'),
      'foto_17.png','foto_18.png','foto_19.jpg','foto_20.png',
      'foto_21.png','foto_22.png','foto_23.png','foto_24.jpg',
      'foto_25.jpg','foto_26.jpg',
    ]),
    price: 8350000, br: 3, ba: 2, m2: 260, lot: 0, year: 2006,
    view: 'Panorámica poniente', style: 'Contemporáneo',
  },
  {
    // EB-SN1595 | RCV634971 | Fuente de las Águilas 16, Lomas de Tecamachalco
    id: 'sc-r03', code: 'SC-R03',
    name: 'Casa Fuente de las Águilas',
    loc: 'Lomas de Tecamachalco',
    tag: 'residencia', status: 'available',
    img: p('sc-r03', 'aguilas_01.jpg'),
    gallery: g('sc-r03', seq(16, 'aguilas', 'jpg')),
    price: 12350000, br: 3, ba: 3, m2: 481, lot: 0, year: 1997,
    view: 'Jardín y patio', style: 'Clásico',
  },
  {
    // EB-VO6528 | RCV671160 | Bosque de Tabachines 152, Bosques de las Lomas
    id: 'sc-r04', code: 'SC-R04',
    name: 'Residencia Bosque de Tabachines',
    loc: 'Bosques de las Lomas',
    tag: 'residencia', status: 'new',
    img: p('sc-r04', 'tabachines_02.jpg'),
    gallery: g('sc-r04', seq(32, 'tabachines', 'jpg')),
    price: 47000000, br: 4, ba: 6, m2: 1000, lot: 639, year: 2026,
    view: 'Jardín y terraza', style: 'Moderno contemporáneo',
  },
  {
    // EB-WJ2237 | RCV681793 | Bosque de Moras, Bosques de las Lomas
    id: 'sc-r05', code: 'SC-R05',
    name: 'Casa Bosque de Moras',
    loc: 'Bosques de las Lomas',
    tag: 'residencia', status: 'available',
    img: p('sc-r05', 'moras_01.png'),
    gallery: g('sc-r05', seq(27, 'moras', 'png')),
    price: 17500000, br: 3, ba: 3, m2: 450, lot: 597, year: 1991,
    view: 'Jardín y terraza amplia', style: 'Clásico contemporáneo',
  },
]

export function fmtPrice(n: number): string {
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(2).replace(/\.00$/, '')}M MXN`
  return `$${(n / 1000).toFixed(0)}K MXN`
}
