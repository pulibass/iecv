import { useParams, Link, Navigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { LEVELS } from "@/data/levels";

export default function NivelDetalle() {
  const { slug } = useParams();
  const level = LEVELS.find((l) => l.slug === slug);

  if (!level) return <Navigate to="/niveles" replace />;

  return (
    <>
      <PageHero eyebrow="Nivel educativo" title={level.name} subtitle={level.description} image={level.coverImage} />

      <section data-nav-theme="light" className="w-full py-20" style={{ backgroundColor: "#FFFFFF" }}>
        <div className="max-w-4xl mx-auto px-6 md:px-10">
          <SectionHeading eyebrow="Grados / salas" title={level.tagline} size="md" />

          <Reveal delay={0.1}>
            <div className="mt-8 flex flex-wrap gap-3">
              {level.grades.map((g) => (
                <span key={g} className="px-5 py-2.5 rounded-full font-semibold text-sm" style={{ backgroundColor: "#F5EEF1", color: "#662B41" }}>
                  {g}
                </span>
              ))}
            </div>
          </Reveal>

          {level.highlight && (
            <Reveal delay={0.15}>
              <div className="mt-10 p-8 rounded flex items-center gap-6" style={{ backgroundColor: "#171518" }}>
                <span className="font-extrabold" style={{ fontSize: 40, color: "#8A5267" }}>{level.highlight.year}</span>
                <span className="font-bold text-white" style={{ fontSize: 18 }}>{level.highlight.label}</span>
              </div>
            </Reveal>
          )}

          <Reveal delay={0.2}>
            <Link to="/actividades" data-cursor="abrir" className="mt-10 inline-flex items-center gap-2 text-sm font-semibold uppercase" style={{ color: "#662B41" }}>
              Ver actividades extracurriculares <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
