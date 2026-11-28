import "server-only";
import { createClient } from "@/lib/supabase/server";

/**
 * Creating, removing and resetting logins needs Supabase's secret key. That key lives inside Supabase
 * (the "admin-users" function), never in this website. The function only accepts a signed-in admin.
 */
async function call<T>(body: Record<string, unknown>): Promise<T & { error?: string }> {
  const supabase = await createClient();
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) return { error: "Not signed in" } as T & { error?: string };
  const res = await fetch(`${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/admin-users`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${session.access_token}`,
      apikey: process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    },
    body: JSON.stringify(body),
    cache: "no-store",
  });
  try {
    return await res.json();
  } catch {
    return { error: "Login service did not respond" } as T & { error?: string };
  }
}

export const authAdmin = {
  createUser: (email: string, password: string) => call<{ id?: string }>({ op: "createUser", email, password }),
  deleteUser: (id: string) => call<{ ok?: boolean }>({ op: "deleteUser", id }),
  setPassword: (id: string, password: string) => call<{ ok?: boolean }>({ op: "setPassword", id, password }),
};
