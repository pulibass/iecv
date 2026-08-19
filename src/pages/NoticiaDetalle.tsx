import { useParams, Navigate, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import NewsCard from "@/components/ui/NewsCard";
import { NEWS } from "@/data/news";

export default function NoticiaDetalle() {
  const { slug } = useParams();
  const post = NEWS.find((n) => n.slug === slug);

  if (!post) return <Navigate to="/noticias" replace />;

  const related = NEWS.filter((n) => n.id !== post.id).slice(0, 2);

  return (
    <>
      <PageHero eyebrow={post.category} title={post.title} subtitle={new Date(post.publishedAt).toLocaleDateString("es-AR", { day: "numeric", month: "long", year: "numeric" })} image={post.coverImage} />

      <section data-nav-theme="light" className="w-full py-16" style={{ backgroundColor: "#FFFFFF" }}>
        <div className="max-w-3xl mx-auto px-6 md:px-10">
          <Reveal>
            <Link to="/noticias" data-cursor="abrir" className="inline-flex items-center gap-2 text-sm font-semibold uppercase mb-10" style={{ color: "#662B41" }}>
              <ArrowLeft size={16} /> Volver a noticias
            </Link>
            <p style={{ fontSize: 17, lineHeight: 1.85, color: "#68636A" }}>{post.content}</p>
            <div className="mt-8 flex flex-wrap gap-2">
              {post.tags.map((t) => (
                <span key={t} className="px-3 py-1.5 rounded-full text-xs font-semibold" style={{ backgroundColor: "#F5EEF1", color: "#662B41" }}>
                  #{t}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {related.length > 0 && (
        <section data-nav-theme="light" className="w-full py-16" style={{ backgroundColor: "#F5EEF1" }}>
          <div className="max-w-8xl mx-auto px-6 md:px-10">
            <h3 className="font-bold mb-8" style={{ fontSize: 20, color: "#171518" }}>También te puede interesar</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {related.map((n) => (
                <NewsCard key={n.id} post={n} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
