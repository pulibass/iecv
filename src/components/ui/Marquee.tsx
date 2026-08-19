import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface MarqueeProps {
  items: string[];
  speed?: number;
  tone?: string;
  bg?: string;
  separator?: string;
}

export default function Marquee({ items, speed = 30, tone = "#171518", bg = "transparent", separator = "·" }: MarqueeProps) {
  const reduced = usePrefersReducedMotion();
  const content = [...items, ...items];

  return (
    <div className="relative w-full overflow-hidden" style={{ backgroundColor: bg }}>
      <style>{`@keyframes cvMarquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }`}</style>
      <div
        className="flex items-center whitespace-nowrap py-5"
        style={{ animation: reduced ? "none" : `cvMarquee ${speed}s linear infinite`, width: "max-content" }}
      >
        {content.map((item, i) => (
          <span key={i} className="flex items-center font-semibold uppercase tracking-wide" style={{ fontSize: "clamp(0.95rem, 1.6vw, 1.35rem)", color: tone, padding: "0 1.75rem", letterSpacing: "0.04em" }}>
            {item}
            <span style={{ marginLeft: "1.75rem", opacity: 0.4 }}>{separator}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
