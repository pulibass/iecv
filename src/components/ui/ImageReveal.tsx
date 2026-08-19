import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { EASE } from "@/lib/tokens";

interface ImageRevealProps {
  src: string;
  alt: string;
  className?: string;
  aspect?: string; // ej. "4 / 5"
  once?: boolean;
  scaleOnView?: boolean; // pequeño zoom-out desde 1.12 a 1 al revelarse
}

/**
 * Revela una imagen mediante clip-path (efecto "cortina" vertical) + un
 * zoom muy sutil que se asienta cuando la imagen entra en viewport.
 * Solo anima transform/clip-path/opacity.
 */
export default function ImageReveal({
  src,
  alt,
  className = "",
  aspect = "4 / 5",
  once = true,
  scaleOnView = true,
}: ImageRevealProps) {
  const ref = useRef(null);
  const inView = useInView(ref, { once, margin: "-10% 0px -10% 0px" });

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`} style={{ aspectRatio: aspect, borderRadius: 4 }}>
      <motion.div
        className="absolute inset-0"
        initial={{ clipPath: "inset(0 0 100% 0)" }}
        animate={inView ? { clipPath: "inset(0 0 0% 0)" } : {}}
        transition={{ duration: 0.9, ease: EASE.out }}
      >
        <motion.img
          src={src}
          alt={alt}
          className="w-full h-full object-cover"
          initial={scaleOnView ? { scale: 1.12 } : {}}
          animate={inView && scaleOnView ? { scale: 1 } : {}}
          transition={{ duration: 1.1, ease: EASE.out }}
        />
      </motion.div>
    </div>
  );
}
