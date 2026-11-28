import { cache } from "react";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export type Role = "admin" | "teacher" | "parent";

export const getSessionProfile = cache(async () => {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data: profile } = await supabase
    .from("profiles")
    .select("id, role, full_name, phone")
    .eq("id", user.id)
    .single();

  return profile ? { user, profile } : null;
});

/** Use at the top of a role's pages: sends other people back to their own area. */
export async function requireRole(role: Role) {
  const session = await getSessionProfile();
  if (!session) redirect("/login");
  if (session.profile.role !== role) redirect("/portal");
  return session;
}
