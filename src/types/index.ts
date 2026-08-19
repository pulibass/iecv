export type Level = "Inicial" | "Primario" | "Secundario";

export interface EducationLevel {
  id: string;
  slug: string;
  name: Level;
  tagline: string;
  description: string;
  grades: string[];
  coverImage: string;
  highlight?: { year: string; label: string };
}

export interface Activity {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  longDescription: string;
  coverImage: string;
  gallery?: string[];
  size?: "lg" | "md" | "sm"; // pista de tamaño para el grid editorial
}

export interface NewsCategory {
  id: string;
  slug: string;
  name: string;
}

export interface NewsPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  coverImage: string;
  category: string;
  tags: string[];
  publishedAt: string; // ISO date
  featured?: boolean;
}

export interface AgendaEvent {
  id: string;
  title: string;
  date: string; // ISO date
  description?: string;
}

export interface MediaEvent {
  id: string;
  slug: string;
  title: string;
  date: string;
  description: string;
  category: "Actos" | "Danza" | "Competencias" | "Jornadas" | "Académico";
  level?: Level | "Todos";
  cover: string;
  images: string[];
  videos?: { title: string; url: string; provider: "youtube" | "vimeo" | "external" }[];
}

export interface HistoryStage {
  id: string;
  year: string;
  title: string;
  description: string;
  images: string[];
  videoUrl?: string;
  order: number;
}

export interface Quote {
  id: string;
  quote: string;
  author: string;
  role?: string;
  photo?: string | null;
  context?: string;
  featured?: boolean;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  description: string;
  targetYear: string;
  images: string[];
  videoUrl?: string;
  features: string[];
}

export interface ContactMessage {
  name: string;
  email: string;
  phone?: string;
  message: string;
  source: "contacto" | "inscripciones" | "familias";
}

export interface AdmissionInquiry {
  studentName?: string;
  guardianName: string;
  email: string;
  phone: string;
  level: Level;
  message?: string;
}
