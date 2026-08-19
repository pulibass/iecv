import { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useScrollY } from "@/hooks/useScrollY";

const NAV_GROUPS: { label: string; to?: string; children?: { to: string; label: string }[] }[] = [
  {
    label: "Institución",
    children: [
      { to: "/institucion", label: "Presentación" },
      { to: "/vida-de-la-escuela", label: "Vida de la escuela" },
      { to: "/institucion/equipo", label: "Equipo" },
      { to: "/institucion/escudo", label: "Nuestro escudo" },
      { to: "/identidad-cristiana", label: "Identidad cristiana" },
    ],
  },
  {
    label: "Propuesta",
    children: [
      { to: "/propuesta-educativa", label: "Propuesta educativa" },
      { to: "/niveles", label: "Niveles educativos" },
      { to: "/actividades", label: "Genios en acción" },
      { to: "/ingles", label: "English" },
    ],
  },
  { label: "Proyecto 2027", to: "/proyecto-2027" },
  { label: "Eventos", to: "/eventos" },
  { label: "Noticias", to: "/noticias" },
  { label: "Agenda", to: "/agenda" },
];

const SCROLL_THRESHOLD = 40;

/**
 * Header con solo dos estados, iguales en todas las páginas:
 * - Arriba de todo: fondo bordó (#662B41), texto blanco.
 * - Al hacer scroll: fondo blanco, texto negro.
 * No depende de qué sección esté visible debajo.
 */
export default function Header() {
  const scrollY = useScrollY();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const location = useLocation();

  useEffect(() => setMobileOpen(false), [location.pathname]);

  const scrolled = scrollY > SCROLL_THRESHOLD || mobileOpen;
  const bg = scrolled ? "#FFFFFF" : "#662B41";
  const textColor = scrolled ? "#171518" : "#FFFFFF";

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-400"
      style={{
        backgroundColor: bg,
        boxShadow: scrolled ? "0 1px 0 rgba(23,21,24,0.08)" : "none",
      }}
    >
      <div className="max-w-8xl mx-auto px-6 md:px-10 h-20 flex items-center justify-between w-15">
        <Link to="/" className="flex items-center">
  <img src={scrolled ? "/logobordo.png" : "/logoblanco.png"} alt="Cita con la Vida" style={{ height: 70, marginTop: 10, marginBottom: 10 }} />
</Link>

        <nav className="hidden lg:flex items-center gap-8">
          {NAV_GROUPS.map((group) => (
            <div
              key={group.label}
              className="relative"
              onMouseEnter={() => group.children && setOpenGroup(group.label)}
              onMouseLeave={() => group.children && setOpenGroup(null)}
            >
              {group.to ? (
                <NavLink
                  to={group.to}
                  className="text-sm font-semibold uppercase flex items-center gap-1"
                  style={{ color: textColor, letterSpacing: "0.03em" }}
                >
                  {group.label}
                </NavLink>
              ) : (
                <button className="text-sm font-semibold uppercase flex items-center gap-1" style={{ color: textColor, letterSpacing: "0.03em" }}>
                  {group.label}
                  <ChevronDown size={14} />
                </button>
              )}

              <AnimatePresence>
                {group.children && openGroup === group.label && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.18 }}
                    className="absolute top-full left-0 mt-2 py-3 min-w-[220px] rounded-lg"
                    style={{ backgroundColor: "#FFFFFF", boxShadow: "0 12px 40px rgba(23,21,24,0.12)" }}
                  >
                    {group.children.map((c) => (
                      <Link
                        key={c.to}
                        to={c.to}
                        className="block px-5 py-2.5 text-sm font-medium hover:bg-[#F5EEF1] transition-colors"
                        style={{ color: "#171518" }}
                      >
                        {c.label}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Link
            to="/inscripciones"
            data-cursor="abrir"
            className="text-sm font-semibold uppercase px-6 py-3 rounded-full transition-colors duration-300"
            style={{
              backgroundColor: scrolled ? "#662B41" : "#FFFFFF",
              color: scrolled ? "#FFFFFF" : "#662B41",
              letterSpacing: "0.03em",
            }}
          >
            Inscripciones
          </Link>
        </div>

        <button className="lg:hidden" aria-label="Abrir menú" onClick={() => setMobileOpen((v) => !v)}>
          {mobileOpen ? <X size={26} color={textColor} /> : <Menu size={26} color={textColor} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden overflow-hidden"
            style={{ backgroundColor: bg }}
          >
            <div className="px-6 pb-8 flex flex-col gap-1">
              {NAV_GROUPS.flatMap((g) => (g.children ? g.children : [{ to: g.to!, label: g.label }])).map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="py-3 font-semibold"
                  style={{ color: textColor, borderBottom: `1px solid ${scrolled ? "#E8E2E5" : "rgba(255,255,255,0.2)"}` }}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                to="/inscripciones"
                className="mt-5 text-center text-sm font-semibold uppercase px-6 py-3.5 rounded-full"
                style={{
                  backgroundColor: scrolled ? "#662B41" : "#FFFFFF",
                  color: scrolled ? "#FFFFFF" : "#662B41",
                }}
              >
                Inscripciones
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
