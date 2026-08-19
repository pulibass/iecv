import { motion } from "framer-motion";
import { EASE } from "@/lib/tokens";

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  image?: string;
}

/**
 * Banner superior de páginas internas. Si hay imagen, ocupa buena parte
 * de la pantalla con overlay sutil; si no, es un bloque editorial claro
 * con mucho espacio negativo (nunca el header gigante tradicional).
 */
export default function PageHero({ eyebrow, title, subtitle, image }: PageHeroProps) {
  if (image) {
    return (
      <section data-nav-theme="dark" className="relative w-full flex items-end overflow-hidden" style={{ height: "62vh", minHeight: 420 }}>
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.4, ease: EASE.out }}
        >
          <img src={image} alt="" className="w-full h-full object-cover" />
        </motion.div>
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(23,21,24,0.15) 0%, rgba(23,21,24,0.7) 100%)" }} />
        <div className="relative z-10 max-w-8xl mx-auto px-6 md:px-10 w-full pb-16">
          {eyebrow && <p className="uppercase font-semibold text-white/70" style={{ fontSize: 13, letterSpacing: "0.22em" }}>{eyebrow}</p>}
          <h1 className="mt-4 font-extrabold text-white leading-[1.02]" style={{ fontSize: "clamp(2.2rem, 5vw, 4rem)" }}>{title}</h1>
          {subtitle && <p className="mt-4 max-w-xl text-white/80" style={{ fontSize: 16 }}>{subtitle}</p>}
        </div>
      </section>
    );
  }

  return (
    <section data-nav-theme="light" className="w-full pt-40 pb-16" style={{ backgroundColor: "#FAF9F8" }}>
      <div className="max-w-8xl mx-auto px-6 md:px-10">
        {eyebrow && <p className="uppercase font-semibold" style={{ fontSize: 13, letterSpacing: "0.22em", color: "#8A5267" }}>{eyebrow}</p>}
        <h1 className="mt-4 font-extrabold leading-[1.02]" style={{ fontSize: "clamp(2.2rem, 4.6vw, 3.6rem)", color: "#171518" }}>{title}</h1>
        {subtitle && <p className="mt-5 max-w-xl" style={{ fontSize: 17, color: "#68636A" }}>{subtitle}</p>}
      </div>
    </section>
  );
}
