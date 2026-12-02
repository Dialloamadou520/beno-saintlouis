// Gestion des admins BENO_SL (réservée au super admin) : liste, ajout d'un éditeur, retrait.
// Les comptes créés ici reçoivent un profil ENO désactivé : aucun accès à l'app ENO.
import { createClient } from 'npm:@supabase/supabase-js@2';

const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json' } });

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  if (req.method !== 'POST') return json({ error: 'Méthode non autorisée' }, 405);

  const admin = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  const jwt = (req.headers.get('Authorization') || '').replace(/^Bearer\s+/i, '');
  const { data: auth } = await admin.auth.getUser(jwt);
  const caller = auth?.user;
  if (!caller) return json({ error: 'Session expirée, reconnecte-toi.' }, 401);

  const { data: me } = await admin.from('beno_admins').select('role').eq('user_id', caller.id).maybeSingle();
  if (me?.role !== 'super') return json({ error: 'Réservé au super admin.' }, 403);

  const body = await req.json().catch(() => ({}));

  if (body.action === 'list') {
    const { data, error } = await admin
      .from('beno_admins')
      .select('user_id, email, role, cree_par_beno, created_at')
      .order('created_at');
    if (error) return json({ error: error.message }, 500);
    return json({ admins: data });
  }

  if (body.action === 'add') {
    const email = String(body.email || '').trim().toLowerCase();
    const password = String(body.password || '');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json({ error: 'E-mail invalide.' }, 400);

    let userId: string | null = null;
    let existant = false;
    for (let page = 1; page <= 20 && !userId; page++) {
      const { data, error } = await admin.auth.admin.listUsers({ page, perPage: 200 });
      if (error) return json({ error: error.message }, 500);
      const u = data.users.find((x) => (x.email || '').toLowerCase() === email);
      if (u) { userId = u.id; existant = true; }
      if (data.users.length < 200) break;
    }

    if (!userId) {
      if (password.length < 8) return json({ error: 'Mot de passe provisoire : 8 caractères minimum.' }, 400);
      const { data, error } = await admin.auth.admin.createUser({ email, password, email_confirm: true });
      if (error || !data.user) return json({ error: error?.message || 'Création impossible.' }, 400);
      userId = data.user.id;
      await admin.from('profiles').update({ actif: false }).eq('id', userId);
    }

    const { data: deja } = await admin.from('beno_admins').select('user_id').eq('user_id', userId).maybeSingle();
    if (deja) return json({ error: 'Ce compte est déjà admin.' }, 409);

    const { error } = await admin.from('beno_admins')
      .insert({ user_id: userId, email, role: 'editeur', cree_par_beno: !existant });
    if (error) return json({ error: error.message }, 500);
    return json({ ok: true, existant });
  }

  if (body.action === 'remove') {
    const userId = String(body.user_id || '');
    if (!userId || userId === caller.id) return json({ error: 'Impossible de retirer ce compte.' }, 400);
    const { data: cible } = await admin.from('beno_admins').select('role, cree_par_beno').eq('user_id', userId).maybeSingle();
    if (!cible) return json({ error: 'Admin introuvable.' }, 404);
    if (cible.role === 'super') return json({ error: 'Impossible de retirer un super admin.' }, 400);
    const { error } = await admin.from('beno_admins').delete().eq('user_id', userId);
    if (error) return json({ error: error.message }, 500);
    if (cible.cree_par_beno) await admin.auth.admin.deleteUser(userId);
    return json({ ok: true });
  }

  return json({ error: 'Action inconnue.' }, 400);
});
