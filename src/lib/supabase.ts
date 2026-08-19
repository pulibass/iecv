import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

/**
 * true solo si VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY están definidas
 * (ver .env.example). Los servicios en src/services/* consultan este flag
 * para decidir si hacen la consulta real a Supabase o devuelven los datos
 * semilla de src/data/*, para que el sitio funcione igual sin backend
 * conectado todavía.
 */
export const isSupabaseConfigured = Boolean(url && anonKey);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(url as string, anonKey as string)
  : null;

if (!isSupabaseConfigured && import.meta.env.DEV) {
  // eslint-disable-next-line no-console
  console.warn(
    "[Supabase] No configurado — usando datos semilla locales. " +
      "Completá .env.local con VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY " +
      "para conectar el backend real (ver .env.example)."
  );
}
