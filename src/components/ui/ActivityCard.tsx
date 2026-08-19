import { useState } from "react";
import { ArrowRight } from "lucide-react";
import type { Activity } from "@/types";

export default function ActivityCard({ activity, onOpen }: { activity: Activity; onOpen: () => void }) {
  const [hover, setHover] = useState(false);
  return (
    <button
      type="button"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onClick={onOpen}
      data-cursor="ver"
      className="relative w-full h-full overflow-hidden text-left"
      style={{ borderRadius: 4, minHeight: 200, border: "none", padding: 0 }}
    >
      <img
        src={activity.coverImage}
        alt={activity.name}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500"
        style={{ transform: hover ? "scale(1.07)" : "scale(1)" }}
      />
      <div
        className="absolute inset-0 transition-all duration-500"
        style={{
          background: hover
            ? "linear-gradient(180deg, rgba(23,21,24,0.05) 0%, rgba(23,21,24,0.85) 100%)"
            : "linear-gradient(180deg, rgba(23,21,24,0) 45%, rgba(23,21,24,0.6) 100%)",
        }}
      />
      <div className="absolute left-0 right-0 bottom-0 p-5">
        <h3 className="font-bold text-white flex items-center gap-2" style={{ fontSize: "clamp(1.1rem, 1.8vw, 1.4rem)" }}>
          {activity.name}
          <ArrowRight size={16} className={`transition-all ${hover ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-2"}`} />
        </h3>
        <p
          className="text-white/80 text-sm mt-1 overflow-hidden transition-all duration-400"
          style={{ maxHeight: hover ? 60 : 0, opacity: hover ? 1 : 0 }}
        >
          {activity.shortDescription}
        </p>
      </div>
    </button>
  );
}
