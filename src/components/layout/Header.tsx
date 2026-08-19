// import { useState, useEffect } from "react";
// import { Link, NavLink, useLocation } from "react-router-dom";
// import { Menu, X, ChevronDown } from "lucide-react";
// import { motion, AnimatePresence } from "framer-motion";
// import { useScrollY } from "@/hooks/useScrollY";

// const NAV_GROUPS: { label: string; to?: string; children?: { to: string; label: string }[] }[] = [
//   {
//     label: "Institución",
//     children: [
//       { to: "/institucion", label: "Presentación" },
//       { to: "/vida-de-la-escuela", label: "Vida de la escuela" },
//       { to: "/institucion/equipo", label: "Equipo" },
//       { to: "/institucion/escudo", label: "Nuestro escudo" },
//       { to: "/identidad-cristiana", label: "Identidad cristiana" },
//     ],
//   },
//   {
//     label: "Propuesta",
//     children: [
//       { to: "/propuesta-educativa", label: "Propuesta educativa" },
//       { to: "/niveles", label: "Niveles educativos" },
//       { to: "/actividades", label: "Genios en acción" },
//       { to: "/ingles", label: "English" },
//     ],
//   },
//   { label: "Proyecto 2027", to: "/proyecto-2027" },
//   { label: "Eventos", to: "/eventos" },
//   { label: "Noticias", to: "/noticias" },
//   { label: "Agenda", to: "/agenda" },
// ];

// const SCROLL_THRESHOLD = 40;

// /**
//  * Header con solo dos estados, iguales en todas las páginas:
//  * - Arriba de todo: fondo bordó (#662B41), texto blanco.
//  * - Al hacer scroll: fondo blanco, texto negro.
//  * No depende de qué sección esté visible debajo.
//  */
// export default function Header() {
//   const scrollY = useScrollY();
//   const [mobileOpen, setMobileOpen] = useState(false);
//   const [openGroup, setOpenGroup] = useState<string | null>(null);
//   const location = useLocation();

//   useEffect(() => setMobileOpen(false), [location.pathname]);

//   const scrolled = scrollY > SCROLL_THRESHOLD || mobileOpen;
//   const bg = scrolled ? "#FFFFFF" : "#662B41";
//   const textColor = scrolled ? "#171518" : "#FFFFFF";

//   return (
//     <header
//       className="fixed top-0 left-0 right-0 z-50 transition-all duration-400"
//       style={{
//         backgroundColor: bg,
//         boxShadow: scrolled ? "0 1px 0 rgba(23,21,24,0.08)" : "none",
//       }}
//     >
//       <div className="max-w-8xl mx-auto px-6 md:px-10 h-20 flex items-center justify-between w-15">
//         <Link to="/" className="flex items-center">
//   <img src={scrolled ? "/logobordo.png" : "/logoblanco.png"} alt="Cita con la Vida" style={{ height: 70, marginTop: 10, marginBottom: 10 }} />
// </Link>

//         <nav className="hidden lg:flex items-center gap-8">
//           {NAV_GROUPS.map((group) => (
//             <div
//               key={group.label}
//               className="relative"
//               onMouseEnter={() => group.children && setOpenGroup(group.label)}
//               onMouseLeave={() => group.children && setOpenGroup(null)}
//             >
//               {group.to ? (
//                 <NavLink
//                   to={group.to}
//                   className="text-sm font-semibold uppercase flex items-center gap-1"
//                   style={{ color: textColor, letterSpacing: "0.03em" }}
//                 >
//                   {group.label}
//                 </NavLink>
//               ) : (
//                 <button className="text-sm font-semibold uppercase flex items-center gap-1" style={{ color: textColor, letterSpacing: "0.03em" }}>
//                   {group.label}
//                   <ChevronDown size={14} />
//                 </button>
//               )}

//               <AnimatePresence>
//                 {group.children && openGroup === group.label && (
//                   <motion.div
//                     initial={{ opacity: 0, y: 8 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     exit={{ opacity: 0, y: 8 }}
//                     transition={{ duration: 0.18 }}
//                     className="absolute top-full left-0 mt-2 py-3 min-w-[220px] rounded-lg"
//                     style={{ backgroundColor: "#FFFFFF", boxShadow: "0 12px 40px rgba(23,21,24,0.12)" }}
//                   >
//                     {group.children.map((c) => (
//                       <Link
//                         key={c.to}
//                         to={c.to}
//                         className="block px-5 py-2.5 text-sm font-medium hover:bg-[#F5EEF1] transition-colors"
//                         style={{ color: "#171518" }}
//                       >
//                         {c.label}
//                       </Link>
//                     ))}
//                   </motion.div>
//                 )}
//               </AnimatePresence>
//             </div>
//           ))}
//         </nav>

//         <div className="hidden lg:block">
//           <Link
//             to="/inscripciones"
//             data-cursor="abrir"
//             className="text-sm font-semibold uppercase px-6 py-3 rounded-full transition-colors duration-300"
//             style={{
//               backgroundColor: scrolled ? "#662B41" : "#FFFFFF",
//               color: scrolled ? "#FFFFFF" : "#662B41",
//               letterSpacing: "0.03em",
//             }}
//           >
//             Inscripciones
//           </Link>
//         </div>

//         <button className="lg:hidden" aria-label="Abrir menú" onClick={() => setMobileOpen((v) => !v)}>
//           {mobileOpen ? <X size={26} color={textColor} /> : <Menu size={26} color={textColor} />}
//         </button>
//       </div>

//       <AnimatePresence>
//         {mobileOpen && (
//           <motion.div
//             initial={{ height: 0, opacity: 0 }}
//             animate={{ height: "auto", opacity: 1 }}
//             exit={{ height: 0, opacity: 0 }}
//             className="lg:hidden overflow-hidden"
//             style={{ backgroundColor: bg }}
//           >
//             <div className="px-6 pb-8 flex flex-col gap-1">
//               {NAV_GROUPS.flatMap((g) => (g.children ? g.children : [{ to: g.to!, label: g.label }])).map((item) => (
//                 <Link
//                   key={item.to}
//                   to={item.to}
//                   className="py-3 font-semibold"
//                   style={{ color: textColor, borderBottom: `1px solid ${scrolled ? "#E8E2E5" : "rgba(255,255,255,0.2)"}` }}
//                 >
//                   {item.label}
//                 </Link>
//               ))}
//               <Link
//                 to="/inscripciones"
//                 className="mt-5 text-center text-sm font-semibold uppercase px-6 py-3.5 rounded-full"
//                 style={{
//                   backgroundColor: scrolled ? "#662B41" : "#FFFFFF",
//                   color: scrolled ? "#FFFFFF" : "#662B41",
//                 }}
//               >
//                 Inscripciones
//               </Link>
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </header>
//   );
// }

import { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useScrollY } from "@/hooks/useScrollY";

const NAV_GROUPS: {
  label: string;
  to?: string;
  children?: { to: string; label: string }[];
}[] = [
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

export default function Header() {
  const scrollY = useScrollY();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [mobileGroup, setMobileGroup] = useState<string | null>(null);

  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setMobileGroup(null);
  }, [location.pathname]);

  // Bloquea el scroll de la página cuando el menú mobile está abierto
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const scrolled = scrollY > SCROLL_THRESHOLD || mobileOpen;
  const bg = scrolled ? "#FFFFFF" : "#662B41";
  const textColor = scrolled ? "#171518" : "#FFFFFF";

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-400"
      style={{
        backgroundColor: bg,
        boxShadow: scrolled
          ? "0 1px 0 rgba(23,21,24,0.08)"
          : "none",
      }}
    >
      {/* HEADER PRINCIPAL */}
      <div className="max-w-8xl mx-auto px-5 sm:px-6 md:px-10 h-20 flex items-center justify-between w-full">
        {/* LOGO */}
        <Link to="/" className="flex items-center shrink-0">
          <img
            src={scrolled ? "/logobordo.png" : "/logoblanco.png"}
            alt="Cita con la Vida"
            className="h-[60px] sm:h-[65px] md:h-[70px] w-auto"
            style={{
              marginTop: 10,
              marginBottom: 10,
            }}
          />
        </Link>

        {/* NAV DESKTOP */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
          {NAV_GROUPS.map((group) => (
            <div
              key={group.label}
              className="relative"
              onMouseEnter={() =>
                group.children && setOpenGroup(group.label)
              }
              onMouseLeave={() =>
                group.children && setOpenGroup(null)
              }
            >
              {group.to ? (
                <NavLink
                  to={group.to}
                  className="text-sm font-semibold uppercase flex items-center gap-1 whitespace-nowrap"
                  style={{
                    color: textColor,
                    letterSpacing: "0.03em",
                  }}
                >
                  {group.label}
                </NavLink>
              ) : (
                <button
                  className="text-sm font-semibold uppercase flex items-center gap-1 whitespace-nowrap"
                  style={{
                    color: textColor,
                    letterSpacing: "0.03em",
                  }}
                >
                  {group.label}
                  <ChevronDown size={14} />
                </button>
              )}

              {/* DROPDOWN DESKTOP */}
              <AnimatePresence>
                {group.children &&
                  openGroup === group.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.18 }}
                      className="absolute top-full left-0 mt-2 py-3 min-w-[220px] rounded-lg"
                      style={{
                        backgroundColor: "#FFFFFF",
                        boxShadow:
                          "0 12px 40px rgba(23,21,24,0.12)",
                      }}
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

        {/* INSCRIPCIONES DESKTOP */}
        <div className="hidden lg:block shrink-0">
          <Link
            to="/inscripciones"
            data-cursor="abrir"
            className="text-sm font-semibold uppercase px-6 py-3 rounded-full transition-colors duration-300 whitespace-nowrap"
            style={{
              backgroundColor: scrolled ? "#662B41" : "#FFFFFF",
              color: scrolled ? "#FFFFFF" : "#662B41",
              letterSpacing: "0.03em",
            }}
          >
            Inscripciones
          </Link>
        </div>

        {/* BOTÓN MOBILE */}
        <button
          className="lg:hidden shrink-0 p-2"
          aria-label={
            mobileOpen ? "Cerrar menú" : "Abrir menú"
          }
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? (
            <X size={28} color={textColor} />
          ) : (
            <Menu size={28} color={textColor} />
          )}
        </button>
      </div>

      {/* MENÚ MOBILE */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden fixed left-0 right-0 top-20 bottom-0 overflow-y-auto"
            style={{
              backgroundColor: bg,
            }}
          >
            <div className="px-5 sm:px-6 py-6 pb-10">

              {NAV_GROUPS.map((group) => {
                const hasChildren = !!group.children;
                const isOpen = mobileGroup === group.label;

                // LINK SIMPLE
                if (!hasChildren && group.to) {
                  return (
                    <Link
                      key={group.label}
                      to={group.to}
                      className="flex items-center justify-between py-4 text-base font-semibold uppercase border-b"
                      style={{
                        color: textColor,
                        borderColor: scrolled
                          ? "#E8E2E5"
                          : "rgba(255,255,255,0.2)",
                      }}
                    >
                      {group.label}
                    </Link>
                  );
                }

                // GRUPO DESPLEGABLE
                return (
                  <div
                    key={group.label}
                    className="border-b"
                    style={{
                      borderColor: scrolled
                        ? "#E8E2E5"
                        : "rgba(255,255,255,0.2)",
                    }}
                  >
                    <button
                      onClick={() =>
                        setMobileGroup(
                          isOpen ? null : group.label
                        )
                      }
                      className="w-full flex items-center justify-between py-4 text-base font-semibold uppercase"
                      style={{
                        color: textColor,
                      }}
                    >
                      {group.label}

                      <ChevronDown
                        size={18}
                        className={`transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    <AnimatePresence>
                      {isOpen && group.children && (
                        <motion.div
                          initial={{
                            height: 0,
                            opacity: 0,
                          }}
                          animate={{
                            height: "auto",
                            opacity: 1,
                          }}
                          exit={{
                            height: 0,
                            opacity: 0,
                          }}
                          className="overflow-hidden"
                        >
                          <div className="pb-3 pl-4">
                            {group.children.map((item) => (
                              <Link
                                key={item.to}
                                to={item.to}
                                className="block py-3 text-sm"
                                style={{
                                  color: textColor,
                                  opacity: 0.85,
                                }}
                              >
                                {item.label}
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}

              {/* INSCRIPCIONES MOBILE */}
              <Link
                to="/inscripciones"
                className="block mt-8 text-center text-sm font-bold uppercase px-6 py-4 rounded-full"
                style={{
                  backgroundColor: scrolled
                    ? "#662B41"
                    : "#FFFFFF",
                  color: scrolled
                    ? "#FFFFFF"
                    : "#662B41",
                  letterSpacing: "0.04em",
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