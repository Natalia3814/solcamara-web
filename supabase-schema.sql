-- Sol Cámara — Supabase schema
-- Ejecutar en: https://supabase.com/dashboard → SQL Editor

-- ── Tabla 1: Leads de contacto ──────────────────────────────────────────────
create table if not exists leads_contacto (
  id              bigserial primary key,
  nombre          text not null,
  correo          text not null,
  telefono        text,
  presupuesto     text,
  mensaje         text,
  horario_llamada text,
  fecha_envio     timestamptz default now()
);

-- ── Tabla 2: Leads de valuación ─────────────────────────────────────────────
create table if not exists leads_valuacion (
  id                bigserial primary key,
  nombre            text not null,
  correo            text not null,
  telefono          text,
  zona              text,
  tipo_propiedad    text,
  condicion         text,
  superficie_m2     numeric,
  recamaras         int,
  anio_construccion int,
  estimado_usd      numeric,
  estimado_mxn      numeric,
  rango_min         numeric,
  rango_max         numeric,
  draft_reporte     text,          -- Para Claude API en Fase 2
  estado            text default 'pendiente',  -- pendiente / enviado
  fecha_envio       timestamptz default now()
);

-- ── Row Level Security ───────────────────────────────────────────────────────
-- Cualquier persona puede insertar (desde el sitio público)
alter table leads_contacto enable row level security;
alter table leads_valuacion enable row level security;

create policy "insert_public_contacto"
  on leads_contacto for insert
  to anon
  with check (true);

create policy "insert_public_valuacion"
  on leads_valuacion for insert
  to anon
  with check (true);

-- Solo la service role puede leer (usado desde el admin con anon key temporal)
-- NOTA: El admin usa el anon key directamente en el cliente.
-- Para producción, considera una API route protegida con password.
create policy "read_all_contacto"
  on leads_contacto for select
  to anon
  using (true);

create policy "read_all_valuacion"
  on leads_valuacion for select
  to anon
  using (true);
