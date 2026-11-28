"use server";

import { revalidatePath } from "next/cache";
import { requireRole } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import type { FormState } from "@/app/admin/actions";

export async function updateEnquiry(_prev: FormState, fd: FormData): Promise<FormState> {
  await requireRole("admin");
  const supabase = await createClient();
  const status = String(fd.get("status") ?? "");
  if (!["new", "contacted", "visited", "admitted", "closed"].includes(status)) return { ok: false, message: "Invalid status" };
  const note = String(fd.get("admin_note") ?? "").trim().slice(0, 1000) || null;
  const { error } = await supabase.from("enquiries").update({ status, admin_note: note }).eq("id", Number(fd.get("id")));
  if (error) return { ok: false, message: "Could not save" };
  revalidatePath("/admin/enquiries");
  revalidatePath("/admin");
  return { ok: true, message: "Saved." };
}

/** Permanently deletes an enquiry (for spam or duplicates). */
export async function deleteEnquiry(_prev: FormState, fd: FormData): Promise<FormState> {
  await requireRole("admin");
  const supabase = await createClient();
  const { data, error } = await supabase.from("enquiries").delete().eq("id", Number(fd.get("id"))).select("id");
  if (error || !data?.length) return { ok: false, message: "Could not delete. Please try again." };
  revalidatePath("/admin/enquiries");
  revalidatePath("/admin");
  return { ok: true, message: "Deleted." };
}
