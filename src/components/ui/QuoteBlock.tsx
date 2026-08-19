import type { Quote } from "@/types";
import Reveal from "./Reveal";

interface QuoteBlockProps {
  quote: Quote;
  size?: "md" | "lg";
  placeholder?: boolean; // muestra aviso de contenido pendiente
}

export default function QuoteBlock({ quote, size = "lg", placeholder = false }: QuoteBlockProps) {
  return (
    <div className="text-center max-w-2xl mx-auto">
      <Reveal>
        {quote.photo ? (
          <img src={quote.photo} alt={quote.author} className="w-20 h-20 rounded-full object-cover mx-auto mb-6" />
        ) : (
          <div
            className="w-20 h-20 rounded-full mx-auto mb-6 flex items-center justify-center"
            style={{ backgroundColor: "#F5EEF1", border: "1px solid #E8E2E5" }}
          >
            <span className="font-bold" style={{ color: "#662B41", fontSize: 22 }}>
              {quote.author
                .split(" ")
                .map((w) => w[0])
                .slice(0, 2)
                .join("")}
            </span>
          </div>
        )}
        <p
          className="font-bold italic leading-snug"
          style={{ fontSize: size === "lg" ? "clamp(1.4rem, 2.6vw, 2rem)" : "clamp(1.1rem, 2vw, 1.4rem)", color: "#481D2E" }}
        >
          "{quote.quote}"
        </p>
        <p className="mt-6 font-semibold" style={{ color: "#662B41", fontSize: 15 }}>
          {quote.author}
        </p>
        {quote.role && <p style={{ color: "#68636A", fontSize: 13 }}>{quote.role}</p>}
      </Reveal>

      {placeholder && (
        <Reveal delay={0.1}>
          <div className="mt-8 inline-block px-5 py-2.5 rounded-full" style={{ backgroundColor: "#FFF3E0", border: "1px solid #E9C77E" }}>
            <p style={{ fontSize: 12.5, color: "#8A6A2C" }}>
              ⚠️ Placeholder — reemplazar por la frase textual real, con autorización correspondiente.
            </p>
          </div>
        </Reveal>
      )}
    </div>
  );
}
