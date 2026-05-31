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

const unsplash = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?w=${w}&q=80&auto=format&fit=crop`

const IMG = {
  hero1: unsplash('photo-1613490493576-7fde63acd811'),
  hero2: unsplash('photo-1582268611958-ebfd161ef9cf'),
  hero3: unsplash('photo-1545324418-cc1a3fa10c00'),
  pool:  unsplash('photo-1512917774080-9991f1c4c750'),
  villa1: unsplash('photo-1564013799919-ab600027ffc6'),
  villa2: unsplash('photo-1600596542815-ffad4c1539a9'),
  villa3: unsplash('photo-1613977257363-707ba9348227'),
  villa4: unsplash('photo-1600210492493-0946911123ea'),
  villa5: unsplash('photo-1502672260266-1c1ef2d93688'),
  villa6: unsplash('photo-1600585154340-be6161a56a0c'),
  villa7: unsplash('photo-1600607687939-ce8a6c25118c'),
  villa8: unsplash('photo-1600566753190-17f0baa2a6c3'),
  villa9: unsplash('photo-1600210492486-724fe5c67fb0'),
  bath:   unsplash('photo-1600566753376-12c8ab7fb75b'),
  art1:   unsplash('photo-1600210491892-03d54c0aaf87'),
}

export const PROPERTIES: Property[] = [
  { id: 'sc-001', code: 'SC-001', name: 'Residencia Reforma', loc: 'Lomas de Chapultepec', tag: 'residencia', status: 'new', img: IMG.hero1, gallery: [IMG.hero1, IMG.villa5, IMG.villa6, IMG.villa7, IMG.bath, IMG.pool], price: 4850000, br: 5, ba: 6, m2: 680, lot: 920, year: 2024, view: 'Jardín privado', style: 'Contemporáneo' },
  { id: 'sc-002', code: 'SC-002', name: 'Casa Bosques', loc: 'Bosques de las Lomas', tag: 'residencia', status: 'available', img: IMG.villa2, gallery: [IMG.villa2, IMG.villa8, IMG.villa9, IMG.bath], price: 7250000, br: 6, ba: 7, m2: 920, lot: 1450, year: 2023, view: 'Barranca', style: 'Arquitectura de autor' },
  { id: 'sc-003', code: 'SC-003', name: 'Penthouse Santa Fe', loc: 'Santa Fe', tag: 'penthouse', status: 'reserved', img: IMG.hero2, gallery: [IMG.hero2, IMG.villa1, IMG.villa6, IMG.bath], price: 3200000, br: 4, ba: 4, m2: 380, lot: 0, year: 2022, view: 'Skyline poniente', style: 'Moderno' },
  { id: 'sc-004', code: 'SC-004', name: 'Departamento Tecamachalco', loc: 'Lomas de Tecamachalco', tag: 'departamento', status: 'available', img: IMG.villa4, gallery: [IMG.villa4, IMG.villa5, IMG.villa6, IMG.villa9], price: 1980000, br: 3, ba: 3, m2: 280, lot: 0, year: 2025, view: 'Bosque', style: 'Minimalista' },
  { id: 'sc-005', code: 'SC-005', name: 'Casa Interlomas', loc: 'Interlomas', tag: 'residencia', status: 'available', img: IMG.hero3, gallery: [IMG.hero3, IMG.villa1, IMG.villa7, IMG.villa9], price: 2450000, br: 4, ba: 5, m2: 520, lot: 680, year: 2024, view: 'Jardín', style: 'Contemporáneo cálido' },
]

export function fmtPrice(n: number): string {
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(2).replace(/\.00$/, '')}M`
  return `$${(n / 1000).toFixed(0)}K`
}
