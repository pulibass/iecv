import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import { MISSION, VISION, PRINCIPLES } from "@/data/institucion";

type Variant = "identidad" | "mision-vision" | "principios";

const CONTENT: Record<Variant, { title: string; subtitle: string }> = {
  identidad: {
    title: "Nuestra identidad",
    subtitle: "Una institución con más de 30 años de trayectoria, formando estudiantes de manera integral.",
  },
  "mision-vision": {
    title: "Misión y visión",
    subtitle: "Lo que nos mueve y hacia dónde vamos como comunidad educativa.",
  },
  principios: {
    title: "Principios pedagógicos",
    subtitle: "Los pilares que sostienen nuestra propuesta educativa día a día.",
  },
};

export default function InstitucionSub({ variant }: { variant: Variant }) {
  const content = CONTENT[variant];

  return (
    <>
      <PageHero eyebrow="Institución" title={content.title} subtitle={content.subtitle} />

      <section data-nav-theme="light" className="w-full py-20" style={{ backgroundColor: "#FFFFFF" }}>
        <div className="max-w-4xl mx-auto px-6 md:px-10">
          {variant === "mision-vision" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-14">
              <Reveal>
                <p className="uppercase font-semibold" style={{ fontSize: 12, letterSpacing: "0.15em", color: "#8A5267" }}>Misión</p>
                <p className="mt-4 font-bold leading-snug" style={{ fontSize: 22, color: "#171518" }}>{MISSION}</p>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="uppercase font-semibold" style={{ fontSize: 12, letterSpacing: "0.15em", color: "#8A5267" }}>Visión</p>
                <p className="mt-4 font-bold leading-snug" style={{ fontSize: 22, color: "#171518" }}>{VISION}</p>
              </Reveal>
            </div>
          )}

          {variant === "principios" && (
            <div className="flex flex-col gap-10">
              {PRINCIPLES.map((p, i) => (
                <Reveal key={p.title} delay={i * 0.06} className="flex gap-6 items-start">
                  <span className="font-extrabold shrink-0" style={{ fontSize: 28, color: "#8A5267" }}>{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="font-bold" style={{ fontSize: 19, color: "#171518" }}>{p.title}</h3>
                    <p className="mt-1" style={{ fontSize: 15, color: "#68636A", lineHeight: 1.65 }}>{p.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          )}

          {variant === "identidad" && (
            <Reveal>
              <p style={{ fontSize: 17, lineHeight: 1.85, color: "#68636A" }}>
                Cita con la Vida nació con la convicción de que educar es acompañar a cada estudiante en su desarrollo
                integral. Más de 30 años después, seguimos sosteniendo esa misma identidad: excelencia académica,
                valores cristianos y un espacio real para que cada chico descubra lo que lo hace único.
              </p>
            </Reveal>
          )}
        </div>
      </section>
    </>
  );
}
