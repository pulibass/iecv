import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import NewsCard from "@/components/ui/NewsCard";
import { NEWS } from "@/data/news";

export default function Noticias() {
  const [featured, ...rest] = NEWS;

  return (
    <>
      <PageHero eyebrow="Contenido vivo" title="Noticias" subtitle="Lo último en Cita con la Vida — actualizado cada vez que la institución publica algo nuevo." />

      <section data-nav-theme="light" className="w-full py-16" style={{ backgroundColor: "#FFFFFF" }}>
        <div className="max-w-8xl mx-auto px-6 md:px-10">
          <Reveal className="mb-14">
            <NewsCard post={featured} size="lg" />
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {rest.map((n, i) => (
              <Reveal key={n.id} delay={i * 0.08}>
                <NewsCard post={n} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
