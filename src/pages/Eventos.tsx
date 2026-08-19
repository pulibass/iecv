import { useMemo, useState } from "react";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import EventCard from "@/components/ui/EventCard";
import { MEDIA_EVENTS } from "@/data/events";

const CATEGORIES = ["Todos", "Actos", "Danza", "Competencias", "Jornadas", "Académico"];

export default function Eventos() {
  const [active, setActive] = useState("Todos");

  const filtered = useMemo(
    () => (active === "Todos" ? MEDIA_EVENTS : MEDIA_EVENTS.filter((e) => e.category === active)),
    [active]
  );

  return (
    <>
      <PageHero eyebrow="Comunidad" title="Eventos y galería" subtitle="Actos, jornadas de danza, competencias y mucho más — un archivo visual vivo de la institución." />

      <section data-nav-theme="light" className="w-full pt-12" style={{ backgroundColor: "#FFFFFF" }}>
        <div className="max-w-8xl mx-auto px-6 md:px-10 flex flex-wrap gap-3">
          {CATEGORIES.map((cat) => {
            const isActive = active === cat;
            return (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                data-cursor="explorar"
                className="px-5 py-2.5 rounded-full text-sm font-semibold uppercase transition-colors"
                style={{
                  backgroundColor: isActive ? "#662B41" : "transparent",
                  color: isActive ? "#FFFFFF" : "#662B41",
                  border: isActive ? "none" : "1px solid #662B41",
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </section>

      <section data-nav-theme="light" className="w-full py-14" style={{ backgroundColor: "#FFFFFF" }}>
        <div className="max-w-8xl mx-auto px-6 md:px-10">
          {filtered.length === 0 ? (
            <p style={{ color: "#68636A" }}>No hay eventos en esta categoría todavía.</p>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
              {filtered.map((ev, i) => (
                <Reveal key={ev.id} delay={Math.min(i * 0.05, 0.4)}>
                  <EventCard event={ev} />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
