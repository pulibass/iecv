import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import ImageReveal from "@/components/ui/ImageReveal";

export default function Ingles() {
  return (
    <>
      <PageHero eyebrow="English" title="Inglés desde sala de 3" subtitle="Un diferencial que acompaña toda la escolaridad obligatoria." />

      <section data-nav-theme="light" className="w-full py-20" style={{ backgroundColor: "#FFFFFF" }}>
        <div className="max-w-8xl mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <SectionHeading title="British School dentro del colegio" size="lg" />
            <Reveal delay={0.15}>
              <p className="mt-6 max-w-md" style={{ fontSize: 17, lineHeight: 1.8, color: "#68636A" }}>
                La institución trabaja inglés desde sala de 3 y durante toda la escolaridad obligatoria, integrando el
                idioma a la vida cotidiana dentro del colegio.
              </p>
            </Reveal>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <ImageReveal src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1000&q=80" alt="Clase de inglés" aspect="4 / 5" />
          </div>
        </div>
      </section>
    </>
  );
}
