import type { EducationLevel } from "@/types";

export const LEVELS: EducationLevel[] = [
  {
    id: "inicial",
    slug: "inicial",
    name: "Inicial",
    tagline: "Sala de 3 · Sala de 4 · Sala de 5",
    description: "Primeros pasos, juego y descubrimiento del mundo, con inglés desde sala de 3.",
    grades: ["Sala de 3", "Sala de 4", "Sala de 5"],
    coverImage: "/nivel-inicial.png",
  },
  {
    id: "primario",
    slug: "primario",
    name: "Primario",
    tagline: "1.º a 6.º grado",
    description: "Bases académicas sólidas, hábitos de estudio y las primeras actividades extracurriculares.",
    grades: ["1.º", "2.º", "3.º", "4.º", "5.º", "6.º"],
    coverImage: "/primaria.png",
  },
  {
    id: "secundario",
    slug: "secundario",
    name: "Secundario",
    tagline: "1.º a 5.º año",
    description: "Orientación, autonomía y preparación para el futuro, con un nuevo 6.º año llegando en 2027.",
    grades: ["1.º", "2.º", "3.º", "4.º", "5.º"],
    coverImage: "/secundaria.png",
    highlight: { year: "2027", label: "Nuevo 6.º año" },
  },
];
