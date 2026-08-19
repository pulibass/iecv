import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import ImageReveal from "@/components/ui/ImageReveal";
import MagneticButton from "@/components/ui/MagneticButton";
import SectionHeading from "@/components/ui/SectionHeading";
import Marquee from "@/components/ui/Marquee";
import QuoteBlock from "@/components/ui/QuoteBlock";
import EducationCard from "@/components/ui/EducationCard";
import ActivityCard from "@/components/ui/ActivityCard";
import NewsCard from "@/components/ui/NewsCard";
import { useCountUp } from "@/hooks/useCountUp";
import { useInView } from "framer-motion";
import { LEVELS } from "@/data/levels";
import { ACTIVITIES } from "@/data/activities";
import { NEWS } from "@/data/news";
import { TESTIMONIALS } from "@/data/history";
import { PROJECT_2027 } from "@/data/project2027";

const HERO_IMG = "/institucion.png";
const IDENTITY_IMG = "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=1200&q=80";
const CRISTO_IMG = "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1200&q=80";

function StatBlock({ value, suffix = "", label }: { value: number; suffix?: string; label: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-20% 0px -20% 0px" });
  const n = useCountUp(value, inView);
  return (
    <div ref={ref}>
      <div className="font-extrabold" style={{ fontSize: "clamp(2.4rem, 5vw, 4rem)", color: "#171518" }}>
        {n}{suffix}
      </div>
      <p className="mt-1 uppercase font-semibold" style={{ fontSize: 12, letterSpacing: "0.1em", color: "#68636A" }}>{label}</p>
    </div>
  );
}

export default function Home() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.3]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 80]);

  return (
    <>
      {/* ============================= HERO EDITORIAL ============================= */}
      <section ref={heroRef} data-nav-theme="dark" className="relative w-full overflow-hidden" style={{ height: "100vh", minHeight: 640 }}>
        <motion.div className="absolute inset-0" style={{ scale: heroScale, opacity: heroOpacity }}>
          <img src={HERO_IMG} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(23,21,24,0.1) 0%, rgba(23,21,24,0.25) 50%, rgba(23,21,24,0.85) 100%)" }} />
        </motion.div>

        <motion.div style={{ y: textY }} className="relative z-10 h-full flex flex-col justify-end max-w-8xl mx-auto px-6 md:px-10 pb-16 md:pb-20">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="uppercase font-semibold text-white/80"
            style={{ fontSize: 13, letterSpacing: "0.3em" }}
          >
            Inicial · Primario · Secundario
          </motion.p>

          <h1 className="mt-5 font-extrabold text-white overflow-hidden" style={{ fontSize: "clamp(2.6rem, 8vw, 6.4rem)", lineHeight: 0.98 }}>
            <motion.span
              className="block"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ delay: 0.2, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              Por aquí entran
            </motion.span>
            <motion.span
              className="block"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ delay: 0.32, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              genios en cuerpo de niños
            </motion.span>
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.6 }}
            className="mt-8 flex flex-wrap items-center gap-5"
          >
            <MagneticButton
              as="a"
              href="/inscripciones"
              className="inline-flex items-center gap-2 text-sm font-semibold uppercase px-7 py-4 rounded-full"
              strength={0.25}
            >
              <span style={{ backgroundColor: "#662B41", color: "#fff" }} className="absolute inset-0 rounded-full -z-10" />
              <span className="relative z-10 flex items-center gap-2" style={{ color: "#fff" }}>
                Inscripciones 2027 <ArrowRight size={16} />
              </span>
            </MagneticButton>
            <Link to="/institucion" data-cursor="abrir" className="text-sm font-semibold uppercase text-white/90 border-b border-white/40 pb-1">
              Conocer la institución
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* ============================= MARQUEE ============================= */}
      <div style={{ backgroundColor: "#662B41" }}>
        <Marquee items={["Educación", "Creatividad", "Excelencia", "Fe", "Innovación", "Comunidad"]} tone="#FFFFFF" speed={26} />
      </div>

      {/* ============================= IDENTIDAD ============================= */}
      <section data-nav-theme="light" className="w-full py-28 md:py-36" style={{ backgroundColor: "#FAF9F8" }}>
        <div className="max-w-8xl mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <SectionHeading eyebrow="Identidad" title="Educar es mucho más que enseñar." size="xl" />
            <Reveal delay={0.15}>
              <p className="mt-6 max-w-md" style={{ fontSize: 17, lineHeight: 1.75, color: "#68636A" }}>
                Cita con la Vida busca formar estudiantes de manera integral, combinando excelencia académica, valores
                cristianos, creatividad, innovación y desarrollo personal.
              </p>
              <div className="mt-10 flex gap-12">
                <StatBlock suffix="+" value={6} label="Años" />
                <StatBlock value={3} label="Niveles" />
                <StatBlock value={8} label="Actividades" />
              </div>
            </Reveal>
          </div>
          <div className="lg:col-span-6 lg:col-start-8">
            <ImageReveal src={IDENTITY_IMG} alt="Estudiantes en clase" aspect="4 / 5" />
          </div>
        </div>
      </section>

      {/* ============================= NIVELES ============================= */}
      <section data-nav-theme="light" className="w-full py-24" style={{ backgroundColor: "#FFFFFF" }}>
        <div className="max-w-8xl mx-auto px-6 md:px-10">
          <div className="flex items-end justify-between flex-wrap gap-4 mb-14">
            <SectionHeading eyebrow="Conocés" title="Un recorrido completo" size="lg" />
            <Reveal>
              <Link to="/niveles" data-cursor="abrir" className="text-sm font-semibold uppercase flex items-center gap-1" style={{ color: "#662B41" }}>
                Ver niveles <ArrowUpRight size={16} />
              </Link>
            </Reveal>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {LEVELS.map((lvl, i) => (
              <Reveal key={lvl.id} delay={i * 0.08}>
                <EducationCard level={lvl} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============================= GENIOS EN ACCIÓN (grid editorial) ============================= */}
      <section data-nav-theme="light" className="w-full py-24" style={{ backgroundColor: "#F5EEF1" }}>
        <div className="max-w-8xl mx-auto px-6 md:px-10">
          <div className="flex items-end justify-between flex-wrap gap-4 mb-14">
            <SectionHeading eyebrow="Ves" title="Genios en acción" size="lg" />
            <Reveal>
              <Link to="/actividades" data-cursor="abrir" className="text-sm font-semibold uppercase flex items-center gap-1" style={{ color: "#662B41" }}>
                Todas las actividades <ArrowUpRight size={16} />
              </Link>
            </Reveal>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4" style={{ gridAutoRows: "180px" }}>
            {ACTIVITIES.slice(0, 6).map((a, i) => (
              <Reveal
                key={a.id}
                delay={i * 0.05}
                className={a.size === "lg" ? "col-span-2 row-span-2" : "col-span-1 row-span-1"}
              >
                <ActivityCard activity={a} onOpen={() => {}} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============================= PROPUESTA EDUCATIVA (editorial split) ============================= */}
      <section data-nav-theme="light" className="w-full py-28" style={{ backgroundColor: "#FFFFFF" }}>
        <div className="max-w-8xl mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <ImageReveal src="https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=1000&q=80" alt="Excelencia académica" aspect="4 / 3" />
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <SectionHeading eyebrow="Descubrís" title="Una educación con propósito" size="xl" />
            <Reveal delay={0.15}>
              <p className="mt-6 max-w-md" style={{ fontSize: 17, lineHeight: 1.75, color: "#68636A" }}>
                Formación integral con excelencia académica, tecnología, ciencias, artes e inglés desde el nivel Inicial.
                Nuestros estudiantes participan cada año en Olimpíadas de Matemática y Ajedrez.
              </p>
              <Link to="/propuesta-educativa" data-cursor="abrir" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold uppercase" style={{ color: "#662B41" }}>
                Conocer la propuesta <ArrowRight size={16} />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============================= VIDA DE LA ESCUELA (teaser oscuro) ============================= */}
      <section data-nav-theme="dark" className="relative w-full py-32 overflow-hidden flex items-center" style={{ minHeight: "70vh" }}>
        <img src="https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=1600&q=80" alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(90deg, rgba(23,21,24,0.9) 0%, rgba(23,21,24,0.5) 60%, rgba(23,21,24,0.2) 100%)" }} />
        <div className="relative z-10 max-w-8xl mx-auto px-6 md:px-10 w-full">
          <SectionHeading eyebrow="Recorrés" title="Una historia que sigue creciendo" tone="light" size="xl" className="max-w-lg" />
          <Reveal delay={0.15}>
            <p className="mt-6 max-w-md text-white/75" style={{ fontSize: 16, lineHeight: 1.75 }}>
              Más de 30 años construyendo, paso a paso, la comunidad educativa que somos hoy.
            </p>
            <Link to="/vida-de-la-escuela" data-cursor="abrir" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold uppercase text-white border-b border-white/50 pb-1">
              Ver la historia completa <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ============================= TESTIMONIOS ============================= */}
      <section data-nav-theme="light" className="w-full py-28" style={{ backgroundColor: "#F5EEF1" }}>
        <div className="max-w-8xl mx-auto px-6 md:px-10">
          <SectionHeading eyebrow="Sentís" title="Lo que dicen las familias" align="center" size="lg" className="mb-16" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <Reveal key={t.id} delay={i * 0.1}>
                <div className="h-full p-8 rounded" style={{ backgroundColor: "#FFFFFF" }}>
                  <QuoteBlock quote={t} size="md" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============================= NOTICIAS ============================= */}
      <section data-nav-theme="light" className="w-full py-24" style={{ backgroundColor: "#FFFFFF" }}>
        <div className="max-w-8xl mx-auto px-6 md:px-10">
          <div className="flex items-end justify-between flex-wrap gap-4 mb-14">
            <SectionHeading eyebrow="Contenido vivo" title="Lo último" size="lg" />
            <Reveal>
              <Link to="/noticias" data-cursor="abrir" className="text-sm font-semibold uppercase flex items-center gap-1" style={{ color: "#662B41" }}>
                Todas las noticias <ArrowUpRight size={16} />
              </Link>
            </Reveal>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2">
              <Reveal><NewsCard post={NEWS[0]} size="lg" /></Reveal>
            </div>
            <div className="flex flex-col gap-8">
              {NEWS.slice(1, 3).map((n, i) => (
                <Reveal key={n.id} delay={i * 0.08}><NewsCard post={n} size="sm" /></Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================= PROYECTO 2027 ============================= */}
      <section data-nav-theme="dark" className="relative w-full py-32 overflow-hidden flex items-center" style={{ minHeight: "80vh" }}>
        <motion.img
          src={PROJECT_2027.images[0]}
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
          initial={{ scale: 1.1 }}
          whileInView={{ scale: 1 }}
          transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
        />
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(23,21,24,0.3) 0%, rgba(23,21,24,0.8) 100%)" }} />
        <div className="relative z-10 max-w-8xl mx-auto px-6 md:px-10 text-center w-full">
          <Reveal>
            <p className="uppercase font-semibold text-white/70" style={{ fontSize: 13, letterSpacing: "0.3em" }}>Descubrís</p>
            <h2 className="mt-4 font-extrabold text-white" style={{ fontSize: "clamp(3rem, 9vw, 7rem)", lineHeight: 1 }}>2027</h2>
            <p className="mt-3 font-bold text-white" style={{ fontSize: "clamp(1.2rem, 2.4vw, 1.8rem)" }}>{PROJECT_2027.title}</p>
          </Reveal>
          <Reveal delay={0.15}>
            <Link to="/proyecto-2027" data-cursor="abrir" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold uppercase text-white border-b border-white/50 pb-1">
              Estamos construyendo el futuro <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ============================= CRISTO EN EL CENTRO ============================= */}
      <section data-nav-theme="dark" className="relative w-full py-28 overflow-hidden flex items-center" style={{ minHeight: "60vh" }}>
        <img src={CRISTO_IMG} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(90deg, rgba(23,21,24,0.88) 0%, rgba(23,21,24,0.5) 60%, rgba(23,21,24,0.15) 100%)" }} />
        <div className="relative z-10 max-w-8xl mx-auto px-6 md:px-10 w-full">
          <SectionHeading eyebrow="Nuestra identidad" title="Cristo en el centro" tone="light" size="xl" className="max-w-md" />
          <Reveal delay={0.15}>
            <p className="mt-6 max-w-md text-white/80" style={{ fontSize: 16, lineHeight: 1.8 }}>
              La formación se sostiene en los valores de la Palabra de Dios y busca acompañar a cada estudiante en su
              desarrollo integral.
            </p>
            <Link to="/identidad-cristiana" data-cursor="abrir" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold uppercase text-white border-b border-white/50 pb-1">
              Conocer más <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ============================= CTA FINAL ============================= */}
      <section data-nav-theme="light" className="w-full py-32 text-center" style={{ backgroundColor: "#FAF9F8" }}>
        <div className="max-w-3xl mx-auto px-6">
          <SectionHeading eyebrow="Terminás" title="¿Querés formar parte de Cita con la Vida?" align="center" size="xl" />
          <Reveal delay={0.15}>
            <div className="mt-10 flex justify-center">
              <MagneticButton as="a" href="/inscripciones" className="relative inline-flex items-center gap-2 text-sm font-semibold uppercase px-8 py-4 rounded-full" strength={0.25}>
                <span style={{ backgroundColor: "#662B41" }} className="absolute inset-0 rounded-full -z-10" />
                <span className="relative z-10 flex items-center gap-2" style={{ color: "#fff" }}>
                  Inscripciones <ArrowRight size={16} />
                </span>
              </MagneticButton>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
