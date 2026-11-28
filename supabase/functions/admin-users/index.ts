import { createClient } from "npm:@supabase/supabase-js@2";

// Creates / removes / resets logins for the school app.
// Only a signed-in ADMIN may call it. The secret key stays inside Supabase and never reaches the website.
// Deployed to the "school-hostel" Supabase project as the function "admin-users" (verify_jwt = true).
// Admins can add other admins, reset another admin's password and remove an admin.
// Safety rules: nobody can remove their own login, and the last remaining admin can never be removed.

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });

Deno.serve(async (req) => {
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);

  const url = Deno.env.get("SUPABASE_URL")!;
  const anon = Deno.env.get("SUPABASE_ANON_KEY")!;
  const service = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

  const authHeader = req.headers.get("Authorization") ?? "";
  const token = authHeader.replace(/^Bearer\s+/i, "");
  if (!token) return json({ error: "Not signed in" }, 401);

  // Who is calling? Use their own token, so the database rules apply to them.
  const caller = createClient(url, anon, {
    global: { headers: { Authorization: authHeader } },
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { data: userData, error: userErr } = await caller.auth.getUser(token);
  if (userErr || !userData.user) return json({ error: "Not signed in" }, 401);
  const { data: me } = await caller.from("profiles").select("role").eq("id", userData.user.id).single();
  if (me?.role !== "admin") return json({ error: "Admins only" }, 403);

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return json({ error: "Bad request" }, 400);
  }

  const admin = createClient(url, service, { auth: { persistSession: false, autoRefreshToken: false } });
  const op = String(body.op ?? "");

  const callerId = userData.user.id;

  async function targetIsAdmin(id: string) {
    const { data } = await admin.from("profiles").select("role").eq("id", id).maybeSingle();
    return data?.role === "admin";
  }

  if (op === "createUser") {
    const email = String(body.email ?? "").trim().toLowerCase();
    const password = String(body.password ?? "");
    if (!email.includes("@") || email.length > 200) return json({ error: "Invalid email" }, 400);
    if (password.length < 6 || password.length > 72) return json({ error: "Password must be 6 to 72 characters" }, 400);
    const { data, error } = await admin.auth.admin.createUser({ email, password, email_confirm: true });
    if (error || !data.user) return json({ error: error?.message ?? "Could not create login" }, 400);
    return json({ id: data.user.id });
  }

  if (op === "deleteUser") {
    const id = String(body.id ?? "");
    if (!id) return json({ error: "Missing id" }, 400);
    if (await targetIsAdmin(id)) {
      if (id === callerId) return json({ error: "You cannot remove your own login" }, 400);
      const { count } = await admin.from("profiles").select("id", { count: "exact", head: true }).eq("role", "admin");
      if ((count ?? 0) <= 1) return json({ error: "The last admin cannot be removed" }, 400);
    }
    const { error } = await admin.auth.admin.deleteUser(id);
    if (error) return json({ error: error.message }, 400);
    return json({ ok: true });
  }

  if (op === "setPassword") {
    const id = String(body.id ?? "");
    const password = String(body.password ?? "");
    if (!id) return json({ error: "Missing id" }, 400);
    if (password.length < 6 || password.length > 72) return json({ error: "Password must be 6 to 72 characters" }, 400);
    const { error } = await admin.auth.admin.updateUserById(id, { password });
    if (error) return json({ error: error.message }, 400);
    return json({ ok: true });
  }

  return json({ error: "Unknown operation" }, 400);
});
