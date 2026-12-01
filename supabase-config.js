// Configuration publique Supabase (URL + clé "anon", sans danger côté navigateur :
// l'accès aux données est protégé par les règles RLS de supabase/schema.sql).
window.BENO_SUPABASE = {
  url: 'https://yrydgbpukkkewmmfgvib.supabase.co',
  anonKey: 'sb_publishable_qqZB8xXWSYNjhjSJaj4ujA_HZoRqQWI'
};

window.benoSupabase = (window.supabase && window.BENO_SUPABASE.url && window.BENO_SUPABASE.anonKey)
  ? window.supabase.createClient(window.BENO_SUPABASE.url, window.BENO_SUPABASE.anonKey)
  : null;
