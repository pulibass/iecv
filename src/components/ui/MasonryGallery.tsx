import { useState } from "react";
import Lightbox, { type LightboxItem } from "./Lightbox";
import Reveal from "./Reveal";
import { Play } from "lucide-react";

export interface MasonryItem {
  id: string | number;
  type: "foto" | "video";
  url: string;
  thumbnail?: string;
  caption?: string;
}

interface MasonryGalleryProps {
  items: MasonryItem[];
  columns?: number;
}

/**
 * Masonry real con CSS columns (no una grilla uniforme): cada foto ocupa
 * su alto natural, generando el ritmo editorial "cards de distinto tamaño"
 * en vez de una grilla perfecta de cuadrados iguales.
 */
export default function MasonryGallery({ items, columns = 3 }: MasonryGalleryProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const lightboxItems: LightboxItem[] = items.map((i) => ({ type: i.type, url: i.url, caption: i.caption }));

  return (
    <>
      <div
        className="gap-4"
        style={{ columnCount: columns, columnGap: 16 }}
      >
        {items.map((item, i) => (
          <div key={item.id} className="mb-4 break-inside-avoid">
            <Reveal delay={Math.min(i * 0.04, 0.3)}>
              <button
                type="button"
                onClick={() => setOpenIndex(i)}
                data-cursor="ver"
                className="relative w-full overflow-hidden group block text-left"
                style={{ borderRadius: 4 }}
              >
                <img
                  src={item.type === "video" ? item.thumbnail ?? item.url : item.url}
                  alt={item.caption ?? ""}
                  className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {item.type === "video" && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                    <div className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center">
                      <Play size={18} className="text-brand ml-0.5" fill="currentColor" />
                    </div>
                  </div>
                )}
                {item.caption && (
                  <div className="absolute left-0 right-0 bottom-0 p-3 bg-gradient-to-t from-black/70 to-transparent">
                    <p className="text-white text-xs">{item.caption}</p>
                  </div>
                )}
              </button>
            </Reveal>
          </div>
        ))}
      </div>

      <Lightbox items={lightboxItems} index={openIndex} onClose={() => setOpenIndex(null)} onNavigate={setOpenIndex} />
    </>
  );
}
