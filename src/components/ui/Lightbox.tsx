import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect } from "react";

export interface LightboxItem {
  type: "foto" | "video";
  url: string;
  caption?: string;
}

interface LightboxProps {
  items: LightboxItem[];
  index: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export default function Lightbox({ items, index, onClose, onNavigate }: LightboxProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (index === null) return;
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNavigate((index + 1) % items.length);
      if (e.key === "ArrowLeft") onNavigate((index - 1 + items.length) % items.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, items.length, onClose, onNavigate]);

  const item = index !== null ? items[index] : null;

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10"
          style={{ backgroundColor: "rgba(23,21,24,0.92)" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="absolute top-5 right-5 text-white/80 hover:text-white"
          >
            <X size={28} />
          </button>

          {items.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Anterior"
                className="absolute left-4 md:left-8 text-white/70 hover:text-white"
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigate((index! - 1 + items.length) % items.length);
                }}
              >
                <ChevronLeft size={36} />
              </button>
              <button
                type="button"
                aria-label="Siguiente"
                className="absolute right-4 md:right-8 text-white/70 hover:text-white"
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigate((index! + 1) % items.length);
                }}
              >
                <ChevronRight size={36} />
              </button>
            </>
          )}

          <motion.div
            key={item.url}
            className="max-w-4xl w-full"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            onClick={(e) => e.stopPropagation()}
          >
            {item.type === "video" ? (
              <video src={item.url} controls autoPlay className="w-full max-h-[80vh] rounded" style={{ backgroundColor: "#000" }} />
            ) : (
              <img src={item.url} alt={item.caption ?? ""} className="w-full max-h-[80vh] object-contain rounded" />
            )}
            {item.caption && <p className="mt-4 text-center text-white/70 text-sm">{item.caption}</p>}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
