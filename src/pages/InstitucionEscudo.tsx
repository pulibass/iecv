import { useState } from "react";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { ESCUDO_MEANINGS } from "@/data/institucion";

/**
 * ⚠️ El círculo/marca de esta página es ilustrativa (placeholder) para
 * demostrar la interacción. El escudo real de la institución NO debe
 * modificarse, deformarse ni recrearse — debe reemplazarse por el
 * archivo oficial (imagen/SVG intocable) con esta interacción aplicada
 * mediante overlays separados, si se la quiere conservar.
 */
export default function InstitucionEscudo() {
  const [active, setActive] = useState(ESCUDO_MEANINGS[0].id);
  const activeMeaning = ESCUDO_MEANINGS.find((m) => m.id === active)!;

  return (
    <>
      <PageHero eyebrow="Institución" title="Nuestro escudo" subtitle="Cuatro símbolos que representan la identidad de Cita con la Vida, basados en el Ideario Institucional." />

      <section data-nav-theme="light" className="w-full py-20" style={{ backgroundColor: "#FFFFFF" }}>
        <div className="max-w-8xl mx-auto px-6 md:px-10 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <Reveal className="flex justify-center">
            <div className="relative w-64 h-64 rounded-full flex items-center justify-center" style={{ border: "2px solid #662B41" }}>
              <span className="font-extrabold text-center px-6" style={{ color: "#662B41", fontSize: 15, lineHeight: 1.4 }}>
                Placeholder<br />escudo institucional
              </span>
            </div>
          </Reveal>

          <div>
            <SectionHeading title="El significado de cada símbolo" size="md" />
            <div className="mt-8 flex flex-col gap-2">
              {ESCUDO_MEANINGS.map((m) => (
                <button
                  key={m.id}
                  onClick={() => setActive(m.id)}
                  data-cursor="explorar"
                  className="text-left p-4 rounded transition-colors"
                  style={{ backgroundColor: active === m.id ? "#F5EEF1" : "transparent" }}
                >
                  <span className="font-bold" style={{ fontSize: 17, color: active === m.id ? "#662B41" : "#171518" }}>{m.title}</span>
                  {active === m.id && (
                    <p className="mt-2" style={{ fontSize: 14.5, color: "#68636A", lineHeight: 1.6 }}>{activeMeaning.desc}</p>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
