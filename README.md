# Cita con la Vida — Sitio institucional (v2)

Rediseño completo: React + TypeScript + Vite + Tailwind + React Router +
Framer Motion + Lucide React. Fase actual: **frontend completo, sin admin
ni Supabase conectado todavía** (datos semilla tipados, listos para
reemplazar por el backend real).

## Requisitos

- Node.js 18+
- npm

## Instalación

```bash
npm install
npm run dev
```

Abre `http://localhost:5173`.

## Paleta y tipografía

- Color institucional: `#662B41` (+ derivados `#481D2E`, `#8A5267`, `#F5EEF1`)
- Fondo: `#FAF9F8` · Texto: `#171518` · Muted: `#68636A` · Borde: `#E8E2E5`
- Tipografía: **Plus Jakarta Sans** (con Manrope como alternativa)

Todo definido en `tailwind.config.js` y `src/lib/tokens.ts`.

## Estructura

```
src/
├── main.tsx / App.tsx        # entrada y router
├── components/
│   ├── layout/                # Header, Footer, Layout, PageTransition
│   └── ui/                    # Reveal, ImageReveal, MagneticButton, Marquee,
│                               # SectionHeading, QuoteBlock, Lightbox,
│                               # MasonryGallery, cards, CustomCursor, PageHero
├── pages/                      # una página por ruta (ver lista abajo)
├── data/                       # datos semilla tipados (reemplazar por Supabase)
├── types/                      # tipos compartidos (reflejan el esquema SQL)
├── hooks/                      # useScrollY, useCountUp, usePrefersReducedMotion
└── lib/                        # tokens de diseño, cliente Supabase
supabase/
└── schema.sql                  # esquema completo con RLS, para la fase 2
```

## Rutas implementadas

| Ruta | Página |
|---|---|
| `/` | Home |
| `/institucion` | Presentación institucional |
| `/institucion/equipo` | Equipo |
| `/institucion/escudo` | Escudo (4 símbolos interactivos) |
| `/institucion/identidad` | Identidad |
| `/institucion/mision-vision` | Misión y visión |
| `/institucion/principios-pedagogicos` | Principios |
| `/vida-de-la-escuela` | Storytelling + timeline + video + frase del fundador |
| `/propuesta-educativa` | Propuesta educativa |
| `/niveles` y `/niveles/:slug` | Niveles educativos |
| `/actividades` | Genios en acción (grid editorial + modal) |
| `/ingles` | English / British School |
| `/proyecto-2027` | Nuevo Salón de Eventos Múltiples |
| `/eventos` y `/eventos/:slug` | Galería viva de eventos |
| `/noticias` y `/noticias/:slug` | Blog institucional |
| `/agenda` | Próximos eventos |
| `/identidad-cristiana` | Cristo en el centro |
| `/inscripciones` | Formulario de inscripción |
| `/familias` | Comunicados y FAQ |
| `/contacto` | Formulario de contacto |

## Componentes de interacción

- **Reveal** — scroll reveal genérico (fade + translate) con Framer Motion.
- **ImageReveal** — imágenes reveladas con `clip-path` + zoom sutil.
- **MagneticButton** — botón con atracción sutil al cursor.
- **Marquee** — cinta de texto en loop (usa las palabras clave institucionales).
- **MasonryGallery + Lightbox** — galería editorial con navegación por teclado.
- **CustomCursor** — solo `pointer: fine`; se apaga con `ENABLE_CUSTOM_CURSOR` en `src/lib/tokens.ts`.
- Todo respeta `prefers-reduced-motion` (Framer Motion configurado globalmente en `main.tsx` con `MotionConfig reducedMotion="user"`).

## ⚠️ Contenido placeholder que hay que reemplazar

1. **Todas las fotos y el video** son de stock/referencia (Unsplash + un video de muestra). Están centralizadas en `src/data/*.ts`.
2. **La frase del Pastor Carlos Belart** (`src/data/history.ts`, `FOUNDER_QUOTE`) es un placeholder explícito — no se inventó ninguna cita. Se completa cuando la institución provea el texto exacto.
3. **El escudo interactivo** (`/institucion/escudo`) usa un círculo de referencia, no el logo real. El archivo oficial del escudo no debe modificarse ni recrearse.

## Próxima fase: backend

1. Crear un proyecto en [supabase.com](https://supabase.com).
2. Copiar `.env.example` a `.env.local` y completar con la URL y anon key del proyecto.
3. Correr `supabase/schema.sql` en el SQL Editor de Supabase (crea todas las tablas + políticas RLS).
4. Reemplazar los imports de `src/data/*.ts` en cada página por llamadas a `supabase` (`src/lib/supabase.ts` ya expone el cliente y `isSupabaseConfigured`).
5. Construir el panel `/admin` con Supabase Auth (login) + CRUD por sección (noticias, eventos, historia, actividades, proyectos, frases, mensajes).

## Notas de performance y accesibilidad

- Animaciones solo con `transform`/`opacity` (Framer Motion + `clip-path` puntual en ImageReveal).
- `useInView` con `once: true` evita animaciones repetidas al hacer scroll hacia arriba y abajo.
- Imágenes con `object-cover` y URLs de Unsplash con parámetros de tamaño ajustados por contexto (evitar pedir imágenes más grandes de lo necesario).
- Navegación por teclado en el Lightbox (flechas + Escape).
- Contraste de texto verificado sobre overlays oscuros (`rgba(23,21,24, …)` graduado).
