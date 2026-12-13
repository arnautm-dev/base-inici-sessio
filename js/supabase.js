import { SUPABASE_URL, SUPABASE_ANON_KEY } from "./config.js";

const isConfigured = SUPABASE_URL.startsWith("http") &&
  SUPABASE_ANON_KEY &&
  !SUPABASE_ANON_KEY.startsWith("YOUR_");

export const supabaseConfigured = isConfigured;

let client = null;
if (isConfigured) {
  const module = await import("https://esm.sh/@supabase/supabase-js@2.120.0");
  client = module.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true
    }
  });
}

export const supabase = client;
