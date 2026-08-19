import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import ActivityCard from "@/components/ui/ActivityCard";
import { ACTIVITIES } from "@/data/activities";
import type { Activity } from "@/types";

export default function Actividades() {
  const [selected, setSelected] = useState<Activity | null>(null);

  return (
    <>
      <PageHero eyebrow="Ves" title="Genios en acción" subtitle="Arte, música, programación, ajedrez, deporte e inglés conviven todos los días dentro de la propuesta educativa." />

      <section data-nav-theme="light" className="w-full py-20" style={{ backgroundColor: "#FFFFFF" }}>
        <div className="max-w-8xl mx-auto px-6 md:px-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4" style={{ gridAutoRows: "220px" }}>
            {ACTIVITIES.map((a) => (
              <div key={a.id} className={a.size === "lg" ? "col-span-2 row-span-2" : "col-span-1 row-span-1"}>
                <ActivityCard activity={a} onOpen={() => setSelected(a)} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10"
            style={{ backgroundColor: "rgba(23,21,24,0.85)" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              className="max-w-2xl w-full bg-white rounded overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative" style={{ aspectRatio: "16 / 9" }}>
                <img src={selected.coverImage} alt={selected.name} className="w-full h-full object-cover" />
                <button onClick={() => setSelected(null)} className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 flex items-center justify-center">
                  <X size={18} />
                </button>
              </div>
              <div className="p-8">
                <h3 className="font-extrabold" style={{ fontSize: 24, color: "#171518" }}>{selected.name}</h3>
                <p className="mt-3" style={{ fontSize: 15.5, lineHeight: 1.75, color: "#68636A" }}>{selected.longDescription}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
