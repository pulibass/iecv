import { useState, type FormEvent } from "react";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";

const inputStyle: React.CSSProperties = {
  fontSize: 15, color: "#171518", backgroundColor: "#FFFFFF",
  border: "1px solid #E8E2E5", borderRadius: 8, padding: "13px 16px", width: "100%",
};
const labelStyle: React.CSSProperties = {
  fontSize: 12, letterSpacing: "0.08em", textTransform: "uppercase", color: "#68636A", marginBottom: 6, display: "block", fontWeight: 600,
};

export default function Contacto() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // En producción: insert en tabla "contact_messages" vía Supabase.
    setSent(true);
  };

  return (
    <>
      <PageHero eyebrow="Contacto" title="Estamos para ayudarte" subtitle="Escribinos y te respondemos a la brevedad." />

      <section data-nav-theme="light" className="w-full py-16" style={{ backgroundColor: "#FFFFFF" }}>
        <div className="max-w-5xl mx-auto px-6 md:px-10 grid grid-cols-1 md:grid-cols-2 gap-16">
          <Reveal>
            <h2 className="font-bold mb-6" style={{ fontSize: 20, color: "#171518" }}>Datos de contacto</h2>
            <div className="flex flex-col gap-5">
              <div className="flex items-center gap-3"><MapPin size={18} color="#662B41" /><span style={{ fontSize: 15, color: "#171518" }}>Córdoba, Argentina</span></div>
              <div className="flex items-center gap-3"><Phone size={18} color="#662B41" /><span style={{ fontSize: 15, color: "#171518" }}>+54 351 000 0000</span></div>
              <div className="flex items-center gap-3"><Mail size={18} color="#662B41" /><span style={{ fontSize: 15, color: "#171518" }}>info@citaconlavida.edu.ar</span></div>
              <div className="flex items-center gap-3"><Clock size={18} color="#662B41" /><span style={{ fontSize: 15, color: "#171518" }}>Lunes a viernes, 8 a 16 hs</span></div>
            </div>
            <div className="mt-8 rounded overflow-hidden" style={{ aspectRatio: "4 / 3", backgroundColor: "#F5EEF1" }}>
              <div className="w-full h-full flex items-center justify-center" style={{ color: "#68636A", fontSize: 13 }}>
                Mapa — conectar Google Maps / Mapbox con la dirección real
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            {sent ? (
              <div className="p-8 rounded" style={{ backgroundColor: "#F5EEF1" }}>
                <h3 className="font-bold" style={{ fontSize: 20, color: "#662B41" }}>¡Gracias, {form.name.split(" ")[0] || ""}!</h3>
                <p className="mt-3" style={{ fontSize: 14.5, color: "#68636A" }}>Recibimos tu mensaje. Te respondemos a la brevedad.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div><label style={labelStyle}>Nombre</label><input name="name" required value={form.name} onChange={handleChange} style={inputStyle} /></div>
                <div><label style={labelStyle}>Email</label><input name="email" type="email" required value={form.email} onChange={handleChange} style={inputStyle} /></div>
                <div><label style={labelStyle}>Mensaje</label><textarea name="message" rows={5} required value={form.message} onChange={handleChange} style={inputStyle} /></div>
                <button type="submit" className="mt-2 text-sm font-semibold uppercase px-8 py-4 rounded-full text-white" style={{ backgroundColor: "#662B41" }}>
                  Enviar mensaje
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </section>
    </>
  );
}
