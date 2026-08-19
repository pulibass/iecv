import { Link } from "react-router-dom";
import { Instagram, Facebook, Mail, MapPin, Phone } from "lucide-react";

const COLUMNS = [
  {
    title: "Institución",
    links: [
      { to: "/institucion", label: "Presentación" },
      { to: "/vida-de-la-escuela", label: "Vida de la escuela" },
      { to: "/institucion/equipo", label: "Equipo" },
      { to: "/identidad-cristiana", label: "Identidad cristiana" },
    ],
  },
  {
    title: "Propuesta",
    links: [
      { to: "/propuesta-educativa", label: "Propuesta educativa" },
      { to: "/niveles", label: "Niveles educativos" },
      { to: "/actividades", label: "Genios en acción" },
      { to: "/ingles", label: "English" },
    ],
  },
  {
    title: "Comunidad",
    links: [
      { to: "/eventos", label: "Eventos y galería" },
      { to: "/noticias", label: "Noticias" },
      { to: "/agenda", label: "Agenda" },
      { to: "/familias", label: "Familias" },
    ],
  },
  {
    title: "Contacto",
    links: [
      { to: "/inscripciones", label: "Inscripciones" },
      { to: "/contacto", label: "Contacto" },
      { to: "/proyecto-2027", label: "Proyecto 2027" },
    ],
  },
];

export default function Footer() {
  return (
    <footer style={{ backgroundColor: "#171518" }}>
      <div className="max-w-8xl mx-auto px-6 md:px-10 pt-20 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12">
          <div className="lg:col-span-2">
            <h3 className="text-white font-extrabold text-xl">INSTITUTO EDUCATIVO</h3>
            <h3 className="text-white font-extrabold text-xl">CITA CON LA VIDA</h3>
            <p className="mt-3 text-white/50 text-sm max-w-xs leading-relaxed">
              Por aquí entran genios en cuerpo de niños. Educación con propósito, desde Inicial hasta Secundario.
            </p>
            <div className="mt-6 flex gap-4">
              <a href="#" aria-label="Instagram" className="text-white/60 hover:text-white"><Instagram size={20} /></a>
              <a href="#" aria-label="Facebook" className="text-white/60 hover:text-white"><Facebook size={20} /></a>
              <a href="mailto:info@citaconlavida.edu.ar" aria-label="Email" className="text-white/60 hover:text-white"><Mail size={20} /></a>
            </div>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h4 className="text-white/40 uppercase text-xs font-semibold" style={{ letterSpacing: "0.1em" }}>{col.title}</h4>
              <ul className="mt-4 flex flex-col gap-2.5">
                {col.links.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className="text-white/70 hover:text-white text-sm transition-colors">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between gap-4 text-white/40 text-xs">
          <div className="flex flex-wrap gap-6">
            <span className="flex items-center gap-1.5"><MapPin size={14} /> Córdoba, Argentina</span>
            <span className="flex items-center gap-1.5"><Phone size={14} /> +54 351 000 0000</span>
          </div>
          <span>© {new Date().getFullYear()} Cita con la Vida. Todos los derechos reservados.</span>
        </div>
      </div>
    </footer>
  );
}
