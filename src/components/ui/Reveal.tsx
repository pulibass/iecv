import { motion, useInView } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { EASE, DURATION } from "@/lib/tokens";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  x?: number;
  duration?: number;
  once?: boolean;
  className?: string;
  as?: "div" | "span" | "li";
}

/**
 * Envuelve contenido y lo anima con fade + translate al entrar en el
 * viewport. Usa Framer Motion (whileInView) y respeta prefers-reduced-motion
 * automáticamente porque anima solo transform/opacity y Framer reduce la
 * animación cuando el sistema lo pide (ver App.tsx: MotionConfig reducedMotion="user").
 */
export default function Reveal({
  children,
  delay = 0,
  y = 28,
  x = 0,
  duration = DURATION.base,
  once = true,
  className,
  as = "div",
}: RevealProps) {
  const ref = useRef(null);
  const inView = useInView(ref, { once, margin: "-10% 0px -10% 0px" });
  const Tag = motion[as];

  return (
    <Tag
      ref={ref}
      className={className}
      initial={{ opacity: 0, y, x }}
      animate={inView ? { opacity: 1, y: 0, x: 0 } : {}}
      transition={{ duration, delay, ease: EASE.out }}
    >
      {children}
    </Tag>
  );
}
