import Reveal from "./Reveal";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  tone?: "dark" | "light"; // "light" = texto claro sobre fondo oscuro
  size?: "md" | "lg" | "xl";
  className?: string;
}

const SIZE_MAP: Record<string, string> = {
  md: "clamp(1.8rem, 3.2vw, 2.6rem)",
  lg: "clamp(2.1rem, 4vw, 3.4rem)",
  xl: "clamp(2.6rem, 6vw, 5rem)",
};

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  tone = "dark",
  size = "lg",
  className = "",
}: SectionHeadingProps) {
  const titleColor = tone === "light" ? "#FFFFFF" : "#171518";
  const subtitleColor = tone === "light" ? "rgba(255,255,255,0.75)" : "#68636A";

  return (
    <div className={`${align === "center" ? "text-center mx-auto" : ""} ${className}`}>
      {eyebrow && (
        <Reveal>
          <p
            className="uppercase font-semibold"
            style={{ fontSize: 13, letterSpacing: "0.22em", color: "#8A5267" }}
          >
            {eyebrow}
          </p>
        </Reveal>
      )}
      <Reveal delay={0.05}>
        <h2
          className="mt-3 font-extrabold leading-[1.05] tracking-tight"
          style={{ fontSize: SIZE_MAP[size], color: titleColor }}
        >
          {title}
        </h2>
      </Reveal>
      {subtitle && (
        <Reveal delay={0.1}>
          <p className={`mt-4 leading-relaxed ${align === "center" ? "mx-auto" : ""}`} style={{ fontSize: 17, color: subtitleColor, maxWidth: 560 }}>
            {subtitle}
          </p>
        </Reveal>
      )}
    </div>
  );
}
