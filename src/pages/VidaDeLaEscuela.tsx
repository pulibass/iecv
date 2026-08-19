import { useState } from "react";
import { Play } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import ImageReveal from "@/components/ui/ImageReveal";
import QuoteBlock from "@/components/ui/QuoteBlock";
import { HISTORY_STAGES, FOUNDER_QUOTE } from "@/data/history";

const HERO_IMG = "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=1920&q=80";
const VIDEO_POSTER = "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1200&q=80";
const VIDEO_SRC = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4";

export default function VidaDeLaEscuela() {
  const [playing, setPlaying] = useState(false);
  const sorted = [...HISTORY_STAGES].sort((a, b) => a.order - b.order);

  return (
    <>
      <PageHero eyebrow="Vida de la escuela" title="Una historia que sigue creciendo" subtitle="Pasado, crecimiento, presente y futuro: así fuimos construyendo la institución que somos hoy." image={HERO_IMG} />

      {/* ============================= TIMELINE NARRATIVO ============================= */}
      <section data-nav-theme="light" className="w-full py-28" style={{ backgroundColor: "#FFFFFF" }}>
        <div className="max-w-6xl mx-auto px-6 md:px-10">
          <div className="flex flex-col gap-28">
            {sorted.map((stage, i) => (
              <div key={stage.id} className={`grid grid-cols-1 md:grid-cols-2 gap-10 items-center ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}>
                <ImageReveal src={stage.images[0]} alt={stage.title} aspect="4 / 3" />
                <div>
                  <Reveal>
                    <span className="font-extrabold" style={{ fontSize: "clamp(2rem, 4vw, 3rem)", color: "#8A5267" }}>{stage.year}</span>
                    <h3 className="mt-2 font-bold" style={{ fontSize: 24, color: "#171518" }}>{stage.title}</h3>
                    <p className="mt-3 max-w-md" style={{ fontSize: 15.5, lineHeight: 1.75, color: "#68636A" }}>{stage.description}</p>
                  </Reveal>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================= VIDEO ============================= */}
      <section data-nav-theme="dark" className="relative w-full py-28" style={{ backgroundColor: "#171518" }}>
        <div className="max-w-5xl mx-auto px-6 md:px-10">
          <SectionHeading eyebrow="Lo vemos" title="El recorrido de Cita con la Vida" tone="light" align="center" size="lg" className="mb-12" />
          <Reveal>
            <div className="relative overflow-hidden rounded" style={{ aspectRatio: "16 / 9" }}>
              {playing ? (
                <video src={VIDEO_SRC} controls autoPlay className="w-full h-full object-cover" style={{ backgroundColor: "#000" }} />
              ) : (
                <button type="button" onClick={() => setPlaying(true)} data-cursor="ver" className="absolute inset-0 w-full h-full" aria-label="Reproducir video">
                  <img src={VIDEO_POSTER} alt="" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/35 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center">
                      <Play size={22} className="text-[#662B41] ml-0.5" fill="currentColor" />
                    </div>
                  </div>
                </button>
              )}
            </div>
            <p className="mt-4 text-center text-white/40 text-xs">* Video de referencia — reemplazar por el video institucional real.</p>
          </Reveal>
        </div>
      </section>

      {/* ============================= FRASE DEL FUNDADOR ============================= */}
      <section data-nav-theme="light" className="w-full py-28" style={{ backgroundColor: "#F5EEF1" }}>
        <div className="max-w-3xl mx-auto px-6 md:px-10">
          <SectionHeading eyebrow="Una palabra que nos marcó" title="" size="md" className="sr-only" />
          <QuoteBlock quote={FOUNDER_QUOTE} placeholder />
        </div>
      </section>
    </>
  );
}
