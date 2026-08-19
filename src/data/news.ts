import type { NewsPost } from "@/types";

export const NEWS: NewsPost[] = [
  {
    id: "1",
    slug: "torneo-interno-de-ajedrez",
    title: "Torneo interno de Ajedrez",
    excerpt: "Estudiantes de Primario y Secundario compitieron durante toda la semana.",
    content:
      "Durante toda la semana, estudiantes de Primario y Secundario participaron del torneo interno de ajedrez, organizado por el área de actividades extracurriculares. Las finales se jugaron el viernes por la tarde con la participación de familias.",
    coverImage: "https://images.unsplash.com/photo-1560174038-da43ac74f01b?auto=format&fit=crop&w=1200&q=80",
    category: "Actividades",
    tags: ["ajedrez", "torneos"],
    publishedAt: "2026-08-05",
    featured: true,
  },
  {
    id: "2",
    slug: "sede-olimpiadas-de-matematica",
    title: "Cita con la Vida, sede de las Olimpíadas de Matemática",
    excerpt: "La institución fue elegida como sede de la instancia regional.",
    content:
      "La institución fue seleccionada como sede de la instancia regional de las Olimpíadas de Matemática, recibiendo a estudiantes de distintos colegios de la zona para la competencia.",
    coverImage: "https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=1200&q=80",
    category: "Académico",
    tags: ["matemática", "olimpiadas"],
    publishedAt: "2026-07-28",
  },
  {
    id: "3",
    slug: "apertura-de-sexto-ano-2027",
    title: "Apertura de 6.º año en 2027",
    excerpt: "El nivel Secundario se amplía con un nuevo año a partir de 2027.",
    content:
      "A partir de 2027, el nivel Secundario contará con un nuevo 6.º año, ampliando la propuesta educativa y consolidando la trayectoria completa dentro de la institución.",
    coverImage: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80",
    category: "Institucional",
    tags: ["2027", "secundario"],
    publishedAt: "2026-07-15",
  },
  {
    id: "4",
    slug: "avanza-la-construccion-del-nuevo-salon",
    title: "Avanza la construcción del nuevo salón",
    excerpt: "La obra del Salón de Eventos Múltiples continúa en marcha de cara a 2027.",
    content:
      "Las obras del nuevo Salón de Eventos Múltiples continúan en marcha. El espacio contará con cancha de básquet, sector para patín y otros deportes, salón cerrado y tribunas tipo gradas.",
    coverImage: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1200&q=80",
    category: "Institucional",
    tags: ["proyecto 2027", "obra"],
    publishedAt: "2026-07-10",
  },
];
