import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import ImageReveal from "@/components/ui/ImageReveal";

const PILLARS = [
  { title: "Excelencia académica", desc: "Exigencia y acompañamiento en cada nivel educativo." },
  { title: "Innovación y tecnología", desc: "Programación y pensamiento computacional desde Primario." },
  { title: "Ciencias", desc: "Experimentación y método científico como forma de aprender." },
  { title: "Artes", desc: "Música, danza y artes visuales integradas a la currícula." },
  { title: "Inglés", desc: "British School dentro de la institución, desde sala de 3." },
  { title: "Creatividad y pensamiento", desc: "Espacios reales para crear, cuestionar y proponer." },
  { title: "Conciencia ambiental", desc: "El cuidado del entorno como parte de la formación." },
  { title: "Liderazgo", desc: "Autonomía, iniciativa y responsabilidad en cada etapa." },
];

export default function PropuestaEducativa() {
  return (
    <>
      <PageHero eyebrow="Descubrís" title="Una educación con propósito" subtitle="Formación integral, basada en el Ideario Institucional de Cita con la Vida." />

      <section data-nav-theme="light" className="w-full py-20" style={{ backgroundColor: "#FFFFFF" }}>
        <div className="max-w-8xl mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <ImageReveal src="https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=1200&q=80" alt="Estudiantes en clase" aspect="4 / 5" />
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <p style={{ fontSize: 17, lineHeight: 1.8, color: "#68636A" }}>
              Acompañamos a cada estudiante desde Inicial hasta Secundario con una propuesta que combina exigencia
              académica, formación en valores y espacio real para que cada chico descubra lo que lo hace único.
            </p>
            <Link to="/niveles" data-cursor="abrir" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold uppercase" style={{ color: "#662B41" }}>
              Ver niveles educativos <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section data-nav-theme="light" className="w-full py-24" style={{ backgroundColor: "#F5EEF1" }}>
        <div className="max-w-8xl mx-auto px-6 md:px-10">
          <SectionHeading eyebrow="Pilares" title="Lo que sostiene nuestra propuesta" size="lg" className="mb-14" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {PILLARS.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.05}>
                <span className="font-extrabold" style={{ fontSize: 26, color: "#8A5267" }}>{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 font-bold" style={{ fontSize: 17, color: "#171518" }}>{p.title}</h3>
                <p className="mt-1" style={{ fontSize: 13.5, color: "#68636A", lineHeight: 1.55 }}>{p.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
