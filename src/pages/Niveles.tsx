import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import EducationCard from "@/components/ui/EducationCard";
import { LEVELS } from "@/data/levels";

export default function Niveles() {
  return (
    <>
      <PageHero eyebrow="Conocés" title="Niveles educativos" subtitle="Un recorrido completo, dentro de la misma institución: Inicial, Primario y Secundario." />

      <section data-nav-theme="light" className="w-full py-20" style={{ backgroundColor: "#FFFFFF" }}>
        <div className="max-w-8xl mx-auto px-6 md:px-10 grid grid-cols-1 md:grid-cols-3 gap-10">
          {LEVELS.map((lvl, i) => (
            <Reveal key={lvl.id} delay={i * 0.08}>
              <EducationCard level={lvl} />
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
