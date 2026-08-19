import { motion } from "framer-motion";
import { Check } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import ImageReveal from "@/components/ui/ImageReveal";
import { PROJECT_2027 } from "@/data/project2027";

export default function Proyecto2027() {
  return (
    <>
      <section data-nav-theme="dark" className="relative w-full flex items-center overflow-hidden" style={{ height: "85vh", minHeight: 560 }}>
        <motion.img
          src={PROJECT_2027.images[0]}
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
        />
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(23,21,24,0.3) 0%, rgba(23,21,24,0.82) 100%)" }} />
        <div className="relative z-10 max-w-8xl mx-auto px-6 md:px-10 text-center w-full">
          <p className="uppercase font-semibold text-white/70" style={{ fontSize: 13, letterSpacing: "0.3em" }}>Descubrís</p>
          <h1 className="mt-4 font-extrabold text-white" style={{ fontSize: "clamp(3rem, 9vw, 7rem)", lineHeight: 1 }}>{PROJECT_2027.targetYear}</h1>
          <p className="mt-3 font-bold text-white" style={{ fontSize: "clamp(1.2rem, 2.4vw, 1.8rem)" }}>Estamos construyendo el futuro</p>
        </div>
      </section>

      <section data-nav-theme="light" className="w-full py-24" style={{ backgroundColor: "#FFFFFF" }}>
        <div className="max-w-8xl mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <SectionHeading title={PROJECT_2027.title} size="lg" />
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-md" style={{ fontSize: 17, lineHeight: 1.8, color: "#68636A" }}>{PROJECT_2027.description}</p>
              <ul className="mt-8 flex flex-col gap-3">
                {PROJECT_2027.features.map((f, i) => (
                  <Reveal key={f} delay={0.05 * i} as="li" className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: "#F5EEF1" }}>
                      <Check size={13} color="#662B41" />
                    </span>
                    <span style={{ fontSize: 15, color: "#171518" }}>{f}</span>
                  </Reveal>
                ))}
              </ul>
              <p className="mt-8 text-xs" style={{ color: "#68636A" }}>* Proyecto en construcción, con finalización prevista para 2027.</p>
            </Reveal>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <ImageReveal src={PROJECT_2027.images[1] ?? PROJECT_2027.images[0]} alt={PROJECT_2027.title} aspect="4 / 5" />
          </div>
        </div>
      </section>
    </>
  );
}
