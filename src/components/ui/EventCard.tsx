import { Link } from "react-router-dom";
import type { MediaEvent } from "@/types";

export default function EventCard({ event }: { event: MediaEvent }) {
  return (
    <Link to={`/eventos/${event.slug}`} data-cursor="explorar" className="group block relative overflow-hidden" style={{ borderRadius: 4, aspectRatio: "4 / 5" }}>
      <img src={event.cover} alt={event.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
      <div className="absolute left-0 right-0 bottom-0 p-5">
        <span className="text-xs uppercase font-semibold text-white/70" style={{ letterSpacing: "0.1em" }}>{event.category}</span>
        <h3 className="mt-1 font-bold text-white leading-snug" style={{ fontSize: 18 }}>{event.title}</h3>
        <p className="mt-1 text-white/70 text-xs">
          {new Date(event.date).toLocaleDateString("es-AR", { day: "numeric", month: "long", year: "numeric" })}
        </p>
      </div>
    </Link>
  );
}
