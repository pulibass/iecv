import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import { AGENDA } from "@/data/agenda";

export default function Agenda() {
  return (
    <>
      <PageHero eyebrow="Próximamente" title="Agenda institucional" subtitle="Los próximos encuentros, torneos y jornadas abiertas a la comunidad educativa." />

      <section data-nav-theme="light" className="w-full py-16" style={{ backgroundColor: "#FFFFFF" }}>
        <div className="max-w-3xl mx-auto px-6 md:px-10 flex flex-col gap-4">
          {AGENDA.map((ev, i) => {
            const date = new Date(ev.date);
            return (
              <Reveal key={ev.id} delay={i * 0.06}>
                <div className="flex items-center gap-6 p-6 rounded" style={{ backgroundColor: "#F5EEF1" }}>
                  <div className="flex flex-col items-center justify-center rounded shrink-0" style={{ width: 64, height: 64, backgroundColor: "#662B41" }}>
                    <span className="font-extrabold text-white" style={{ fontSize: 20, lineHeight: 1 }}>
                      {date.toLocaleDateString("es-AR", { day: "2-digit" })}
                    </span>
                    <span className="uppercase font-semibold" style={{ fontSize: 10, letterSpacing: "0.1em", color: "#D8B7C2" }}>
                      {date.toLocaleDateString("es-AR", { month: "short" })}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-bold" style={{ fontSize: 18, color: "#171518" }}>{ev.title}</h3>
                    {ev.description && <p className="mt-1" style={{ fontSize: 14, color: "#68636A" }}>{ev.description}</p>}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>
    </>
  );
}
