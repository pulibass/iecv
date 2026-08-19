import { useState } from "react";
import { Plus } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { FAQS_FAMILIAS } from "@/data/institucion";

export default function Familias() {
  const [open, setOpen] = useState(0);

  return (
    <>
      <PageHero eyebrow="Familias" title="Información para la comunidad" subtitle="Comunicados, documentación y respuestas a las preguntas más frecuentes." />

      <section data-nav-theme="light" className="w-full py-16" style={{ backgroundColor: "#FFFFFF" }}>
        <div className="max-w-3xl mx-auto px-6 md:px-10">
          <SectionHeading title="Preguntas frecuentes" size="md" className="mb-10" />
          <div className="flex flex-col gap-3">
            {FAQS_FAMILIAS.map((f, i) => {
              const isOpen = open === i;
              return (
                <Reveal key={f.q} delay={i * 0.05}>
                  <div className="rounded overflow-hidden" style={{ backgroundColor: "#F5EEF1" }}>
                    <button onClick={() => setOpen(isOpen ? -1 : i)} className="w-full flex items-center justify-between text-left p-5">
                      <span className="font-bold" style={{ fontSize: 16, color: "#171518" }}>{f.q}</span>
                      <Plus size={18} style={{ color: "#662B41", transform: isOpen ? "rotate(45deg)" : "none", transition: "transform 0.3s" }} />
                    </button>
                    <div style={{ maxHeight: isOpen ? 200 : 0, overflow: "hidden", transition: "max-height 0.35s ease" }}>
                      <p className="px-5 pb-5" style={{ fontSize: 14.5, lineHeight: 1.7, color: "#68636A" }}>{f.a}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
