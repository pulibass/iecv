import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import { TEAM } from "@/data/institucion";

export default function InstitucionEquipo() {
  return (
    <>
      <PageHero eyebrow="Institución" title="Personas detrás de cada logro" />
      <section data-nav-theme="light" className="w-full py-20" style={{ backgroundColor: "#FFFFFF" }}>
        <div className="max-w-8xl mx-auto px-6 md:px-10 grid grid-cols-2 md:grid-cols-4 gap-8">
          {TEAM.map((m, i) => (
            <Reveal key={m.name} delay={i * 0.08}>
              <div className="overflow-hidden rounded" style={{ aspectRatio: "3 / 4" }}>
                <img src={m.img} alt={m.name} className="w-full h-full object-cover" />
              </div>
              <h3 className="mt-4 font-bold" style={{ fontSize: 16, color: "#171518" }}>{m.name}</h3>
              <p style={{ fontSize: 13, color: "#68636A" }}>{m.role}</p>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
