import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import type { EducationLevel } from "@/types";
import ImageReveal from "./ImageReveal";

export default function EducationCard({ level }: { level: EducationLevel }) {
  return (
    <Link to={`/niveles/${level.slug}`} data-cursor="abrir" className="group block">
      <ImageReveal src={level.coverImage} alt={level.name} aspect="3 / 4" />
      <div className="mt-5 flex items-start justify-between gap-3">
        <div>
          <h3 className="font-extrabold" style={{ fontSize: 24, color: "#171518" }}>{level.name}</h3>
          <p className="mt-1" style={{ fontSize: 13.5, color: "#8A5267", letterSpacing: "0.04em" }}>{level.tagline}</p>
        </div>
        <ArrowUpRight
          size={22}
          className="mt-1 shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
          style={{ color: "#662B41" }}
        />
      </div>
      {level.highlight && (
        <div className="mt-3 inline-flex items-baseline gap-2">
          <span className="font-extrabold" style={{ fontSize: 20, color: "#662B41" }}>{level.highlight.year}</span>
          <span className="uppercase font-semibold" style={{ fontSize: 11.5, letterSpacing: "0.08em", color: "#68636A" }}>{level.highlight.label}</span>
        </div>
      )}
    </Link>
  );
}
