import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { MISSION, VISION, PRINCIPLES } from "@/data/institucion";

const SUBPAGES = [
  { to: "/vida-de-la-escuela", label: "Vida de la escuela", desc: "Cómo se fue construyendo la institución." },
  { to: "/institucion/equipo", label: "Equipo", desc: "Las personas detrás de cada logro." },
  { to: "/institucion/escudo", label: "Nuestro escudo", desc: "El significado de cada símbolo." },
  { to: "/identidad-cristiana", label: "Identidad cristiana", desc: "Cristo en el centro de la formación." },
];

export default function Institucion() {
  return (
    <>
      <PageHero eyebrow="Institución" title="Una comunidad con identidad propia" subtitle="Más de 30 años formando estudiantes de manera integral." />

      <section data-nav-theme="light" className="w-full py-20" style={{ backgroundColor: "#FFFFFF" }}>
        <div className="max-w-8xl mx-auto px-6 md:px-10 grid grid-cols-1 md:grid-cols-2 gap-14">
          <Reveal>
            <p className="uppercase font-semibold" style={{ fontSize: 12, letterSpacing: "0.15em", color: "#8A5267" }}>Misión</p>
            <p className="mt-4 font-bold leading-snug" style={{ fontSize: 24, color: "#171518" }}>{MISSION}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="uppercase font-semibold" style={{ fontSize: 12, letterSpacing: "0.15em", color: "#8A5267" }}>Visión</p>
            <p className="mt-4 font-bold leading-snug" style={{ fontSize: 24, color: "#171518" }}>{VISION}</p>
          </Reveal>
        </div>
      </section>

      <section data-nav-theme="light" className="w-full py-24" style={{ backgroundColor: "#F5EEF1" }}>
        <div className="max-w-8xl mx-auto px-6 md:px-10">
          <SectionHeading eyebrow="Principios" title="Lo que nos define" size="lg" className="mb-14" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PRINCIPLES.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.06}>
                <span className="font-extrabold" style={{ fontSize: 32, color: "#8A5267" }}>{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 font-bold" style={{ fontSize: 19, color: "#171518" }}>{p.title}</h3>
                <p className="mt-2" style={{ fontSize: 14.5, color: "#68636A", lineHeight: 1.6 }}>{p.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section data-nav-theme="light" className="w-full py-24" style={{ backgroundColor: "#FFFFFF" }}>
        <div className="max-w-8xl mx-auto px-6 md:px-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {SUBPAGES.map((s, i) => (
            <Reveal key={s.to} delay={i * 0.06}>
              <Link to={s.to} data-cursor="abrir" className="group flex items-center justify-between p-8 rounded" style={{ backgroundColor: "#F5EEF1" }}>
                <div>
                  <h3 className="font-bold" style={{ fontSize: 20, color: "#171518" }}>{s.label}</h3>
                  <p className="mt-1" style={{ fontSize: 14, color: "#68636A" }}>{s.desc}</p>
                </div>
                <ArrowUpRight size={22} className="shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" style={{ color: "#662B41" }} />
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
