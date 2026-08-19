import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="pt-40 pb-32 text-center px-6">
      <h1 className="font-extrabold" style={{ fontSize: 32, color: "#662B41" }}>Página no encontrada</h1>
      <p className="mt-4" style={{ color: "#68636A" }}>La página que buscás no existe o fue movida.</p>
      <Link to="/" className="mt-8 inline-block text-sm font-semibold uppercase" style={{ color: "#662B41" }}>Volver al inicio</Link>
    </div>
  );
}
