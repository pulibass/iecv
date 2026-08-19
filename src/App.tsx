import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import Layout from "@/components/layout/Layout";
import PageTransition from "@/components/layout/PageTransition";

import Home from "@/pages/Home";
import Institucion from "@/pages/Institucion";
import InstitucionEquipo from "@/pages/InstitucionEquipo";
import InstitucionEscudo from "@/pages/InstitucionEscudo";
import InstitucionSub from "@/pages/InstitucionSub";
import VidaDeLaEscuela from "@/pages/VidaDeLaEscuela";
import PropuestaEducativa from "@/pages/PropuestaEducativa";
import Niveles from "@/pages/Niveles";
import NivelDetalle from "@/pages/NivelDetalle";
import Actividades from "@/pages/Actividades";
import Ingles from "@/pages/Ingles";
import Proyecto2027 from "@/pages/Proyecto2027";
import Eventos from "@/pages/Eventos";
import EventoDetalle from "@/pages/EventoDetalle";
import Noticias from "@/pages/Noticias";
import NoticiaDetalle from "@/pages/NoticiaDetalle";
import Agenda from "@/pages/Agenda";
import IdentidadCristiana from "@/pages/IdentidadCristiana";
import Inscripciones from "@/pages/Inscripciones";
import Familias from "@/pages/Familias";
import Contacto from "@/pages/Contacto";
import NotFound from "@/pages/NotFound";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  const location = useLocation();

  return (
    <Layout>
      <ScrollToTop />
      <AnimatePresence mode="wait">
        <PageTransition key={location.pathname}>
          <Routes location={location}>
            <Route path="/" element={<Home />} />

            <Route path="/institucion" element={<Institucion />} />
            <Route path="/institucion/equipo" element={<InstitucionEquipo />} />
            <Route path="/institucion/escudo" element={<InstitucionEscudo />} />
            <Route path="/institucion/identidad" element={<InstitucionSub variant="identidad" />} />
            <Route path="/institucion/mision-vision" element={<InstitucionSub variant="mision-vision" />} />
            <Route path="/institucion/principios-pedagogicos" element={<InstitucionSub variant="principios" />} />

            <Route path="/vida-de-la-escuela" element={<VidaDeLaEscuela />} />
            <Route path="/propuesta-educativa" element={<PropuestaEducativa />} />

            <Route path="/niveles" element={<Niveles />} />
            <Route path="/niveles/:slug" element={<NivelDetalle />} />

            <Route path="/actividades" element={<Actividades />} />
            <Route path="/ingles" element={<Ingles />} />
            <Route path="/proyecto-2027" element={<Proyecto2027 />} />

            <Route path="/eventos" element={<Eventos />} />
            <Route path="/eventos/:slug" element={<EventoDetalle />} />

            <Route path="/noticias" element={<Noticias />} />
            <Route path="/noticias/:slug" element={<NoticiaDetalle />} />

            <Route path="/agenda" element={<Agenda />} />
            <Route path="/identidad-cristiana" element={<IdentidadCristiana />} />
            <Route path="/inscripciones" element={<Inscripciones />} />
            <Route path="/familias" element={<Familias />} />
            <Route path="/contacto" element={<Contacto />} />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </PageTransition>
      </AnimatePresence>
    </Layout>
  );
}
