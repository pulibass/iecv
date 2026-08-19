import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import type { NewsPost } from "@/types";

export default function NewsCard({ post, size = "md" }: { post: NewsPost; size?: "sm" | "md" | "lg" }) {
  const isLg = size === "lg";
  return (
    <Link to={`/noticias/${post.slug}`} data-cursor="abrir" className="group block">
      <div className="relative overflow-hidden" style={{ borderRadius: 4, aspectRatio: isLg ? "16 / 10" : "4 / 3" }}>
        <img src={post.coverImage} alt={post.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
      </div>
      <div className="mt-4 flex items-center gap-2 text-xs uppercase font-semibold" style={{ color: "#8A5267", letterSpacing: "0.1em" }}>
        <span>{post.category}</span>
        <span className="opacity-40">·</span>
        <span className="opacity-70">{new Date(post.publishedAt).toLocaleDateString("es-AR", { day: "numeric", month: "short", year: "numeric" })}</span>
      </div>
      <h3 className="mt-2 font-bold leading-snug flex items-start gap-2" style={{ fontSize: isLg ? 22 : 18, color: "#171518" }}>
        {post.title}
        <ArrowUpRight size={18} className="mt-1 shrink-0 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
      </h3>
      <p className="mt-2 line-clamp-2" style={{ fontSize: 14.5, color: "#68636A" }}>{post.excerpt}</p>
    </Link>
  );
}
