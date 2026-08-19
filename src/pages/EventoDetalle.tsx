import { useParams, Navigate, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import MasonryGallery, { type MasonryItem } from "@/components/ui/MasonryGallery";
import Reveal from "@/components/ui/Reveal";
import EventCard from "@/components/ui/EventCard";
import { MEDIA_EVENTS } from "@/data/events";

export default function EventoDetalle() {
  const { slug } = useParams();
  const event = MEDIA_EVENTS.find((e) => e.slug === slug);

  if (!event) return <Navigate to="/eventos" replace />;

  const galleryItems: MasonryItem[] = [
    ...event.images.map((url, i) => ({ id: `img-${i}`, type: "foto" as const, url, caption: event.title })),
    ...(event.videos ?? []).map((v, i) => ({ id: `vid-${i}`, type: "video" as const, url: v.url, thumbnail: event.cover, caption: v.title })),
  ];

  const related = MEDIA_EVENTS.filter((e) => e.id !== event.id && e.category === event.category).slice(0, 3);

  return (
    <>
      <PageHero eyebrow={event.category} title={event.title} subtitle={event.description} image={event.cover} />

      <section data-nav-theme="light" className="w-full py-16" style={{ backgroundColor: "#FFFFFF" }}>
        <div className="max-w-6xl mx-auto px-6 md:px-10">
          <Reveal>
            <Link to="/eventos" data-cursor="abrir" className="inline-flex items-center gap-2 text-sm font-semibold uppercase mb-10" style={{ color: "#662B41" }}>
              <ArrowLeft size={16} /> Volver a eventos
            </Link>
          </Reveal>
          <MasonryGallery items={galleryItems} />
        </div>
      </section>

      {related.length > 0 && (
        <section data-nav-theme="light" className="w-full py-16" style={{ backgroundColor: "#F5EEF1" }}>
          <div className="max-w-8xl mx-auto px-6 md:px-10">
            <h3 className="font-bold mb-8" style={{ fontSize: 20, color: "#171518" }}>Eventos relacionados</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
              {related.map((e) => (
                <EventCard key={e.id} event={e} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
