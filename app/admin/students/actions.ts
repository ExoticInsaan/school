"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireRole } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { authAdmin } from "@/lib/authAdmin";
import { parseClass } from "@/lib/classes";
import type { FormState } from "@/app/admin/actions";

const TYPES = ["school", "hostel", "both"];

function refresh(id?: number) {
  revalidatePath("/admin/students");
  revalidatePath("/admin");
  if (id) revalidatePath(`/admin/students/${id}`);
}

/** Saves changes to one student. */
export async function updateStudent(_prev: FormState, fd: FormData): Promise<FormState> {
  await requireRole("admin");
  const db = await createClient();
  const id = Number(fd.get("id"));
  const admission_no = String(fd.get("admission_no") ?? "").trim();
  const full_name = String(fd.get("student_name") ?? "").trim();
  const { class_name, section } = parseClass(fd.get("class_name"), fd.get("section"));
  const type = String(fd.get("type") ?? "school").trim().toLowerCase();
  if (!id) return { ok: false, message: "Student not found" };
  if (!admission_no || !full_name || !class_name) return { ok: false, message: "Admission no, name and class are required" };
  if (!TYPES.includes(type)) return { ok: false, message: "Type must be school, hostel or both" };

  const { data: dup } = await db.from("students").select("id").eq("admission_no", admission_no).neq("id", id).maybeSingle();
  if (dup) return { ok: false, message: "Another student already has this admission number" };

  // class (create if new)
  let classId: number;
  const { data: existing } = await db.from("classes").select("id").eq("class_name", class_name).eq("section", section).maybeSingle();
  if (existing) classId = existing.id;
  else {
    const { data: created, error } = await db.from("classes").insert({ class_name, section }).select("id").single();
    if (error || !created) return { ok: false, message: "Could not save the class" };
    classId = created.id;
  }

  const { error } = await db.from("students").update({
    admission_no, full_name, class_id: classId, student_type: type,
    roll_no: String(fd.get("roll_no") ?? "").trim() || null,
    father_name: String(fd.get("father_name") ?? "").trim() || null,
    parent_phone: String(fd.get("parent_phone") ?? "").trim() || null,
  }).eq("id", id);
  if (error) return { ok: false, message: "Could not save. Please try again." };
  refresh(id);
  return { ok: true, message: "Saved." };
}

/** Marks a student as left (hidden from the main list) or brings them back. Nothing is deleted. */
export async function setStudentActive(_prev: FormState, fd: FormData): Promise<FormState> {
  await requireRole("admin");
  const db = await createClient();
  const id = Number(fd.get("id"));
  const active = String(fd.get("active")) === "true";
  const { error } = await db.from("students").update({ active }).eq("id", id);
  if (error) return { ok: false, message: "Could not change the status. Please try again." };
  refresh(id);
  return { ok: true, message: active ? "Student restored." : "Marked as left." };
}

/** Permanently deletes a student. The admission number must be typed to confirm. */
export async function deleteStudent(_prev: FormState, fd: FormData): Promise<FormState> {
  await requireRole("admin");
  const db = await createClient();
  const id = Number(fd.get("id"));
  const typed = String(fd.get("confirm") ?? "").trim().toLowerCase();
  const { data: s } = await db.from("students").select("id, admission_no, parent_id").eq("id", id).maybeSingle();
  if (!s) return { ok: false, message: "Student not found" };
  if (typed !== s.admission_no.trim().toLowerCase()) return { ok: false, message: "The admission number does not match" };

  const { data: gone, error } = await db.from("students").delete().eq("id", id).select("id");
  if (error) {
    return {
      ok: false,
      message: error.code === "23503"
        ? "This student has fee or attendance records, so it can't be deleted. Use “Mark as left” instead."
        : "Could not delete. Please try again.",
    };
  }
  if (!gone?.length) return { ok: false, message: "Could not delete. Please try again." };

  // Tidy up an old parent login that nobody else uses (older records only).
  if (s.parent_id) {
    const { count } = await db.from("students").select("id", { count: "exact", head: true }).eq("parent_id", s.parent_id);
    const { data: prof } = await db.from("profiles").select("role").eq("id", s.parent_id).maybeSingle();
    if ((count ?? 0) === 0 && prof?.role === "parent") await authAdmin.deleteUser(s.parent_id);
  }
  refresh();
  redirect("/admin/students?notice=deleted");
}
