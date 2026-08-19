import { useState, type FormEvent } from "react";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import { LEVELS } from "@/data/levels";
import type { Level } from "@/types";

const inputStyle: React.CSSProperties = {
  fontSize: 15,
  color: "#171518",
  backgroundColor: "#FFFFFF",
  border: "1px solid #E8E2E5",
  borderRadius: 8,
  padding: "13px 16px",
  width: "100%",
};

const labelStyle: React.CSSProperties = {
  fontSize: 12,
  letterSpacing: "0.08em",
  textTransform: "uppercase",
  color: "#68636A",
  marginBottom: 6,
  display: "block",
  fontWeight: 600,
};

export default function Inscripciones() {
  const [form, setForm] = useState({ guardianName: "", studentName: "", email: "", phone: "", level: "Inicial" as Level, message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // En producción: insert en tabla "admission_inquiries" vía Supabase.
    setSent(true);
  };

  return (
    <>
      <PageHero eyebrow="Terminás" title="¿Querés formar parte de Cita con la Vida?" subtitle="Contanos un poco sobre tu familia y nos pondremos en contacto a la brevedad." />

      <section data-nav-theme="light" className="w-full py-16" style={{ backgroundColor: "#FFFFFF" }}>
        <div className="max-w-5xl mx-auto px-6 md:px-10 grid grid-cols-1 md:grid-cols-2 gap-16">
          <Reveal>
            <h2 className="font-bold mb-6" style={{ fontSize: 20, color: "#171518" }}>Niveles disponibles</h2>
            <div className="flex flex-col gap-4">
              {LEVELS.map((lvl) => (
                <div key={lvl.id} className="p-5 rounded" style={{ backgroundColor: "#F5EEF1" }}>
                  <h3 className="font-bold" style={{ fontSize: 17, color: "#662B41" }}>{lvl.name}</h3>
                  <p className="mt-1" style={{ fontSize: 13.5, color: "#68636A" }}>{lvl.tagline}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            {sent ? (
              <div className="p-8 rounded" style={{ backgroundColor: "#F5EEF1" }}>
                <h3 className="font-bold" style={{ fontSize: 20, color: "#662B41" }}>¡Gracias, {form.guardianName.split(" ")[0] || "familia"}!</h3>
                <p className="mt-3" style={{ fontSize: 14.5, lineHeight: 1.6, color: "#68636A" }}>
                  Recibimos tu consulta sobre el nivel {form.level}. Nos vamos a poner en contacto a la brevedad.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div>
                  <label style={labelStyle}>Nombre del adulto responsable</label>
                  <input name="guardianName" required value={form.guardianName} onChange={handleChange} style={inputStyle} />
                </div>
                <div>
                  <label style={labelStyle}>Nombre del estudiante (opcional)</label>
                  <input name="studentName" value={form.studentName} onChange={handleChange} style={inputStyle} />
                </div>
                <div>
                  <label style={labelStyle}>Email</label>
                  <input name="email" type="email" required value={form.email} onChange={handleChange} style={inputStyle} />
                </div>
                <div>
                  <label style={labelStyle}>Teléfono</label>
                  <input name="phone" required value={form.phone} onChange={handleChange} style={inputStyle} />
                </div>
                <div>
                  <label style={labelStyle}>Nivel de interés</label>
                  <select name="level" value={form.level} onChange={handleChange} style={inputStyle}>
                    {LEVELS.map((l) => (
                      <option key={l.id} value={l.name}>{l.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label style={labelStyle}>Mensaje (opcional)</label>
                  <textarea name="message" rows={4} value={form.message} onChange={handleChange} style={inputStyle} />
                </div>
                <button type="submit" className="mt-2 text-sm font-semibold uppercase px-8 py-4 rounded-full text-white" style={{ backgroundColor: "#662B41" }}>
                  Enviar consulta
                </button>
                <p style={{ fontSize: 12, color: "#68636A" }}>
                  * Formulario de demostración — se conecta a la tabla "admission_inquiries" cuando se integre Supabase.
                </p>
              </form>
            )}
          </Reveal>
        </div>
      </section>
    </>
  );
}
