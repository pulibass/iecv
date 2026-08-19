-- =========================================================================
-- CITA CON LA VIDA — Esquema Supabase (fase 2, backend)
-- Correr en el SQL Editor de Supabase, en orden, en un proyecto nuevo.
-- =========================================================================

create extension if not exists "uuid-ossp";

-- ---------- ROLES Y PERFILES ----------------------------------------------
create type public.app_role as enum ('SUPER_ADMIN', 'EDITOR');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  role public.app_role not null default 'EDITOR',
  created_at timestamptz not null default now()
);

-- ---------- NOTICIAS -------------------------------------------------------
create table public.categories (
  id uuid primary key default uuid_generate_v4(),
  slug text unique not null,
  name text not null
);

create table public.tags (
  id uuid primary key default uuid_generate_v4(),
  slug text unique not null,
  name text not null
);

create table public.news (
  id uuid primary key default uuid_generate_v4(),
  slug text unique not null,
  title text not null,
  excerpt text,
  content text not null,
  cover_image text,
  category_id uuid references public.categories(id),
  status text not null default 'draft' check (status in ('draft', 'published')),
  published_at timestamptz,
  seo_title text,
  seo_description text,
  created_by uuid references public.profiles(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.news_tags (
  news_id uuid references public.news(id) on delete cascade,
  tag_id uuid references public.tags(id) on delete cascade,
  primary key (news_id, tag_id)
);

-- ---------- NIVELES Y ACTIVIDADES ------------------------------------------
create table public.education_levels (
  id uuid primary key default uuid_generate_v4(),
  slug text unique not null,
  name text not null,
  tagline text,
  description text,
  grades text[] default '{}',
  cover_image text,
  highlight_year text,
  highlight_label text,
  sort_order int default 0
);

create table public.activities (
  id uuid primary key default uuid_generate_v4(),
  slug text unique not null,
  name text not null,
  short_description text,
  long_description text,
  cover_image text,
  size text default 'md' check (size in ('lg', 'md', 'sm')),
  sort_order int default 0
);

-- ---------- EVENTOS Y GALERÍAS ---------------------------------------------
create table public.events (
  id uuid primary key default uuid_generate_v4(),
  slug text unique not null,
  title text not null,
  description text,
  category text not null check (category in ('Actos', 'Danza', 'Competencias', 'Jornadas', 'Académico')),
  level text check (level in ('Inicial', 'Primario', 'Secundario', 'Todos')),
  cover_image text,
  event_date date not null,
  status text not null default 'draft' check (status in ('draft', 'published')),
  created_by uuid references public.profiles(id),
  created_at timestamptz not null default now()
);

create table public.event_media (
  id uuid primary key default uuid_generate_v4(),
  event_id uuid references public.events(id) on delete cascade,
  type text not null check (type in ('foto', 'video')),
  url text not null,
  caption text,
  sort_order int default 0
);

create table public.galleries (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  description text,
  created_at timestamptz not null default now()
);

create table public.gallery_images (
  id uuid primary key default uuid_generate_v4(),
  gallery_id uuid references public.galleries(id) on delete cascade,
  url text not null,
  caption text,
  is_cover boolean default false,
  sort_order int default 0
);

create table public.videos (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  url text not null,
  provider text not null check (provider in ('youtube', 'vimeo', 'external')),
  related_type text check (related_type in ('event', 'news', 'activity', 'history', 'project')),
  related_id uuid,
  created_at timestamptz not null default now()
);

-- ---------- VIDA DE LA ESCUELA -----------------------------------------------
create table public.school_history (
  id uuid primary key default uuid_generate_v4(),
  year text not null,
  title text not null,
  description text,
  video_url text,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

create table public.history_media (
  id uuid primary key default uuid_generate_v4(),
  history_id uuid references public.school_history(id) on delete cascade,
  type text not null check (type in ('foto', 'video', 'documento')),
  url text not null,
  caption text,
  sort_order int default 0
);

-- ---------- FRASES (incluye la del fundador) --------------------------------
create table public.quotes (
  id uuid primary key default uuid_generate_v4(),
  quote text not null,
  author text not null,
  role text,
  photo text,
  context text,
  featured boolean default false,
  created_at timestamptz not null default now()
);

-- ---------- PROYECTOS (ej. Proyecto 2027) -----------------------------------
create table public.projects (
  id uuid primary key default uuid_generate_v4(),
  slug text unique not null,
  title text not null,
  description text,
  target_year text,
  features text[] default '{}',
  images text[] default '{}',
  video_url text,
  status text not null default 'draft' check (status in ('draft', 'published')),
  created_at timestamptz not null default now()
);

-- ---------- PÁGINAS EDITABLES (misión, visión, identidad, etc.) -------------
create table public.pages (
  id uuid primary key default uuid_generate_v4(),
  slug text unique not null,     -- ej. 'mision-vision', 'identidad', 'principios-pedagogicos'
  title text not null,
  content jsonb not null default '{}',
  updated_at timestamptz not null default now()
);

-- ---------- CONTACTO E INSCRIPCIONES ----------------------------------------
create table public.contact_messages (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  email text not null,
  phone text,
  message text not null,
  source text not null default 'contacto' check (source in ('contacto', 'inscripciones', 'familias')),
  status text not null default 'nuevo' check (status in ('nuevo', 'leido', 'respondido', 'archivado')),
  created_at timestamptz not null default now()
);

create table public.admission_inquiries (
  id uuid primary key default uuid_generate_v4(),
  student_name text,
  guardian_name text not null,
  email text not null,
  phone text not null,
  level text not null check (level in ('Inicial', 'Primario', 'Secundario')),
  message text,
  status text not null default 'nuevo' check (status in ('nuevo', 'leido', 'respondido', 'archivado')),
  created_at timestamptz not null default now()
);

-- ---------- CONFIGURACIÓN DEL SITIO -----------------------------------------
create table public.site_settings (
  key text primary key,
  value jsonb not null
);

create table public.social_links (
  id uuid primary key default uuid_generate_v4(),
  platform text not null,
  url text not null,
  sort_order int default 0
);

create table public.navigation_items (
  id uuid primary key default uuid_generate_v4(),
  label text not null,
  path text not null,
  parent_id uuid references public.navigation_items(id),
  sort_order int default 0
);

-- =========================================================================
-- ROW LEVEL SECURITY
-- Regla general: lectura pública SOLO de contenido publicado.
-- Escritura: solo usuarios autenticados con perfil en `profiles`
-- (EDITOR o SUPER_ADMIN). Los mensajes de contacto/inscripción se pueden
-- crear públicamente (insert) pero solo el staff los puede leer.
-- =========================================================================

alter table public.news enable row level security;
alter table public.events enable row level security;
alter table public.event_media enable row level security;
alter table public.galleries enable row level security;
alter table public.gallery_images enable row level security;
alter table public.videos enable row level security;
alter table public.school_history enable row level security;
alter table public.history_media enable row level security;
alter table public.quotes enable row level security;
alter table public.projects enable row level security;
alter table public.pages enable row level security;
alter table public.activities enable row level security;
alter table public.education_levels enable row level security;
alter table public.categories enable row level security;
alter table public.tags enable row level security;
alter table public.news_tags enable row level security;
alter table public.social_links enable row level security;
alter table public.navigation_items enable row level security;
alter table public.site_settings enable row level security;
alter table public.contact_messages enable row level security;
alter table public.admission_inquiries enable row level security;
alter table public.profiles enable row level security;

-- Helper: ¿el usuario autenticado tiene perfil de staff?
create or replace function public.is_staff()
returns boolean
language sql
security definer
stable
as $$
  select exists (
    select 1 from public.profiles where id = auth.uid()
  );
$$;

-- Lectura pública de contenido publicado
create policy "public read published news" on public.news for select using (status = 'published');
create policy "public read published events" on public.events for select using (status = 'published');
create policy "public read event media" on public.event_media for select using (
  exists (select 1 from public.events e where e.id = event_id and e.status = 'published')
);
create policy "public read galleries" on public.galleries for select using (true);
create policy "public read gallery images" on public.gallery_images for select using (true);
create policy "public read videos" on public.videos for select using (true);
create policy "public read history" on public.school_history for select using (true);
create policy "public read history media" on public.history_media for select using (true);
create policy "public read quotes" on public.quotes for select using (true);
create policy "public read published projects" on public.projects for select using (status = 'published');
create policy "public read pages" on public.pages for select using (true);
create policy "public read activities" on public.activities for select using (true);
create policy "public read levels" on public.education_levels for select using (true);
create policy "public read categories" on public.categories for select using (true);
create policy "public read tags" on public.tags for select using (true);
create policy "public read news_tags" on public.news_tags for select using (true);
create policy "public read social_links" on public.social_links for select using (true);
create policy "public read navigation_items" on public.navigation_items for select using (true);
create policy "public read site_settings" on public.site_settings for select using (true);

-- Cualquiera puede CREAR un mensaje de contacto/inscripción, pero solo
-- el staff puede leerlos, actualizarlos o borrarlos.
create policy "public insert contact_messages" on public.contact_messages for insert with check (true);
create policy "staff read contact_messages" on public.contact_messages for select using (public.is_staff());
create policy "staff update contact_messages" on public.contact_messages for update using (public.is_staff());
create policy "staff delete contact_messages" on public.contact_messages for delete using (public.is_staff());

create policy "public insert admission_inquiries" on public.admission_inquiries for insert with check (true);
create policy "staff read admission_inquiries" on public.admission_inquiries for select using (public.is_staff());
create policy "staff update admission_inquiries" on public.admission_inquiries for update using (public.is_staff());
create policy "staff delete admission_inquiries" on public.admission_inquiries for delete using (public.is_staff());

-- Escritura de contenido: solo staff (todas las tablas de contenido)
create policy "staff write news" on public.news for all using (public.is_staff()) with check (public.is_staff());
create policy "staff write events" on public.events for all using (public.is_staff()) with check (public.is_staff());
create policy "staff write event_media" on public.event_media for all using (public.is_staff()) with check (public.is_staff());
create policy "staff write galleries" on public.galleries for all using (public.is_staff()) with check (public.is_staff());
create policy "staff write gallery_images" on public.gallery_images for all using (public.is_staff()) with check (public.is_staff());
create policy "staff write videos" on public.videos for all using (public.is_staff()) with check (public.is_staff());
create policy "staff write history" on public.school_history for all using (public.is_staff()) with check (public.is_staff());
create policy "staff write history_media" on public.history_media for all using (public.is_staff()) with check (public.is_staff());
create policy "staff write quotes" on public.quotes for all using (public.is_staff()) with check (public.is_staff());
create policy "staff write projects" on public.projects for all using (public.is_staff()) with check (public.is_staff());
create policy "staff write pages" on public.pages for all using (public.is_staff()) with check (public.is_staff());
create policy "staff write activities" on public.activities for all using (public.is_staff()) with check (public.is_staff());
create policy "staff write levels" on public.education_levels for all using (public.is_staff()) with check (public.is_staff());
create policy "staff write categories" on public.categories for all using (public.is_staff()) with check (public.is_staff());
create policy "staff write tags" on public.tags for all using (public.is_staff()) with check (public.is_staff());
create policy "staff write news_tags" on public.news_tags for all using (public.is_staff()) with check (public.is_staff());
create policy "staff write social_links" on public.social_links for all using (public.is_staff()) with check (public.is_staff());
create policy "staff write navigation_items" on public.navigation_items for all using (public.is_staff()) with check (public.is_staff());
create policy "staff write site_settings" on public.site_settings for all using (public.is_staff()) with check (public.is_staff());

-- Perfiles: cada usuario ve el propio; SUPER_ADMIN ve todos.
create policy "read own profile" on public.profiles for select using (auth.uid() = id);
create policy "super_admin read all profiles" on public.profiles for select using (
  exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'SUPER_ADMIN')
);
