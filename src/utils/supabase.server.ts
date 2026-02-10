import { createClient } from "@supabase/supabase-js";
import { getRequest } from "./request-context";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    "Faltan las variables de entorno de Supabase. " +
      "Asegurate de tener VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY en tu entorno.",
  );
}

export function getSupabaseServerClient() {
  const request = getRequest();
  const cookieHeader = request.headers.get("cookie") ?? "";

  return createClient(supabaseUrl, supabaseAnonKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
      detectSessionInUrl: false,
    },
    global: {
      headers: {
        cookie: cookieHeader,
      },
    },
  });
}
