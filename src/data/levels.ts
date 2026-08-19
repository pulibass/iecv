import type { EducationLevel } from "@/types";

export const LEVELS: EducationLevel[] = [
  {
    id: "inicial",
    slug: "inicial",
    name: "Inicial",
    tagline: "Sala de 3 · Sala de 4 · Sala de 5",
    description: "Primeros pasos, juego y descubrimiento del mundo, con inglés desde sala de 3.",
    grades: ["Sala de 3", "Sala de 4", "Sala de 5"],
    coverImage: "https://images.unsplash.com/photo-1587616211892-b6c2fb7d79e3?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "primario",
    slug: "primario",
    name: "Primario",
    tagline: "1.º a 6.º grado",
    description: "Bases académicas sólidas, hábitos de estudio y las primeras actividades extracurriculares.",
    grades: ["1.º", "2.º", "3.º", "4.º", "5.º", "6.º"],
    coverImage: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "secundario",
    slug: "secundario",
    name: "Secundario",
    tagline: "1.º a 5.º año",
    description: "Orientación, autonomía y preparación para el futuro, con un nuevo 6.º año llegando en 2027.",
    grades: ["1.º", "2.º", "3.º", "4.º", "5.º"],
    coverImage: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80",
    highlight: { year: "2027", label: "Nuevo 6.º año" },
  },
];
