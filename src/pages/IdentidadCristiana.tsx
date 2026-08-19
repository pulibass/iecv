import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

const CRISTO_IMG = "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1600&q=80";

export default function IdentidadCristiana() {
  return (
    <>
      <section data-nav-theme="dark" className="relative w-full flex items-center overflow-hidden" style={{ height: "75vh", minHeight: 520 }}>
        <img src={CRISTO_IMG} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(90deg, rgba(23,21,24,0.88) 0%, rgba(23,21,24,0.5) 60%, rgba(23,21,24,0.15) 100%)" }} />
        <div className="relative z-10 max-w-8xl mx-auto px-6 md:px-10 w-full">
          <SectionHeading eyebrow="Nuestra identidad" title="Cristo en el centro" tone="light" size="xl" className="max-w-lg" />
        </div>
      </section>

      <section data-nav-theme="light" className="w-full py-24" style={{ backgroundColor: "#FFFFFF" }}>
        <div className="max-w-3xl mx-auto px-6 md:px-10 text-center">
          <Reveal>
            <p style={{ fontSize: 18, lineHeight: 1.9, color: "#68636A" }}>
              La formación se sostiene en los valores de la Palabra de Dios y busca acompañar a cada estudiante en su
              desarrollo integral. Esta identidad no se transmite como un contenido aparte, sino que está integrada
              naturalmente en la vida cotidiana de la institución.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
