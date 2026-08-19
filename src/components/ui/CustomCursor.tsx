import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ENABLE_CUSTOM_CURSOR } from "@/lib/tokens";

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState("");
  const [visible, setVisible] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { stiffness: 500, damping: 40 });
  const springY = useSpring(y, { stiffness: 500, damping: 40 });

  useEffect(() => {
    if (!ENABLE_CUSTOM_CURSOR) return;
    setEnabled(window.matchMedia("(pointer: fine)").matches);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
      const target = (e.target as HTMLElement)?.closest?.("[data-cursor]") as HTMLElement | null;
      setLabel(target?.dataset.cursor || "");
    };
    const leave = () => setVisible(false);
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseleave", leave);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <>
      <style>{`@media (pointer: fine) { .cv-cursor-zone, .cv-cursor-zone * { cursor: none !important; } }`}</style>
      <motion.div
        className="cv-cursor-zone fixed z-[9999] pointer-events-none"
        style={{ left: springX, top: springY, translateX: "-50%", translateY: "-50%", opacity: visible ? 1 : 0 }}
      >
        <div
          className="flex items-center justify-center rounded-full transition-all duration-200"
          style={{
            width: label ? 60 : 8,
            height: label ? 60 : 8,
            backgroundColor: label ? "rgba(23,21,24,0.6)" : "#662B41",
            border: label ? "1.5px solid rgba(255,255,255,0.7)" : "none",
          }}
        >
          {label && <span className="text-white text-[10px] uppercase font-semibold" style={{ letterSpacing: "0.06em" }}>{label}</span>}
        </div>
      </motion.div>
    </>
  );
}
