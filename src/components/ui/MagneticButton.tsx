import { motion, useMotionValue, useSpring } from "framer-motion";
import { type ReactNode, useRef } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface MagneticButtonProps {
  children: ReactNode;
  onClick?: () => void;
  as?: "button" | "a";
  href?: string;
  className?: string;
  strength?: number; // 0.2–0.4 recomendado, sutil
}

/**
 * Botón que se desplaza levemente hacia el cursor cuando el mouse está
 * cerca (efecto "magnético"), y vuelve a su posición con un spring al
 * salir. Se desactiva con prefers-reduced-motion. No hace nada en touch
 * (no hay mousemove), así que en mobile es un botón normal.
 */
export default function MagneticButton({
  children,
  onClick,
  as = "button",
  href,
  className = "",
  strength = 0.3,
}: MagneticButtonProps) {
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 200, damping: 15 });
  const springY = useSpring(y, { stiffness: 200, damping: 15 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (reduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    x.set(relX * strength);
    y.set(relY * strength);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const Tag = motion[as] as typeof motion.button;

  return (
    <Tag
      ref={ref as never}
      href={href as never}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY, position: "relative", display: "inline-flex" }}
      className={className}
      data-cursor="abrir"
    >
      {children}
    </Tag>
  );
}
