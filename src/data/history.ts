import type { HistoryStage, Quote } from "@/types";

export const HISTORY_STAGES: HistoryStage[] = [
  {
    id: "1",
    year: "2021",
    title: "La fundación",
    description:
      "Cita con la Vida abre sus puertas con un grupo reducido de familias y la convicción de que educar es acompañar a cada estudiante en su desarrollo integral.",
    images: ["https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1200&q=80"],
    order: 1,
  },
  {
    id: "2",
    year: "2023",
    title: "Apertura del nivel Primario",
    description: "El crecimiento de la comunidad educativa impulsa la apertura completa del nivel Primario.",
    images: ["https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80"],
    order: 2,
  },
  {
    id: "3",
    year: "2024",
    title: "Nivel Secundario",
    description: "Se incorpora el nivel Secundario, completando una trayectoria educativa integral.",
    images: ["https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80"],
    order: 3,
  },
  {
    id: "4",
    year: "2025",
    title: "Nuevas actividades extracurriculares",
    description: "Se suman Programación, Ajedrez y Danza, ampliando los espacios de expresión y desarrollo.",
    images: ["https://images.unsplash.com/photo-1518133910546-b6c2fb7d79e3?auto=format&fit=crop&w=1200&q=80"],
    order: 4,
  },
  {
    id: "5",
    year: "Hoy",
    title: "Una comunidad que sigue creciendo",
    description: "Más de 30 años después, seguimos sosteniendo los mismos valores con una mirada puesta en el futuro.",
    images: ["https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=1200&q=80"],
    order: 5,
  },
  {
    id: "6",
    year: "2027",
    title: "Nuevo Salón de Eventos Múltiples",
    description: "Un nuevo espacio pensado para que la comunidad educativa siga creciendo.",
    images: ["https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1200&q=80"],
    order: 6,
  },
];

// ⚠️ Placeholder — no inventar la frase. Se completa cuando la institución
// provea el texto exacto del Pastor Carlos Belart, con autorización.
export const FOUNDER_QUOTE: Quote = {
  id: "founder",
  quote: "[Aquí va la frase textual del Pastor Carlos Belart — completar antes de publicar]",
  author: "Pastor Carlos Belart",
  role: "Fundador de Cita con la Vida",
  photo: null,
  featured: true,
};

export const TESTIMONIALS: Quote[] = [
  {
    id: "t1",
    quote: "Elegimos esta institución por los valores, pero nos quedamos por el acompañamiento diario.",
    author: "Familia Gómez",
    role: "Mamá de alumno de Primario",
    photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
  },
  {
    id: "t2",
    quote: "El nivel académico es exigente pero muy bien acompañado.",
    author: "Familia Rodríguez",
    role: "Papá de alumna de Secundario",
    photo: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80",
  },
  {
    id: "t3",
    quote: "Los primeros meses fueron clave: el equipo de Inicial nos acompañó a nosotros tanto como a nuestro hijo.",
    author: "Familia Fernández",
    role: "Mamá de alumno de Inicial",
    photo: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&w=200&q=80",
  },
];
