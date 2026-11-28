"use server";

import { revalidatePath } from "next/cache";
import { getSessionProfile } from "@/lib/auth";
import { FEATURES } from "@/lib/features";
import { createClient } from "@/lib/supabase/server";
import { todayIST } from "@/lib/format";
import type { FormState } from "@/app/admin/actions";

const STATUSES = ["present", "absent", "late", "leave"];

function collect(fd: FormData, prefix: string) {
  const out: { id: string; status: string }[] = [];
  for (const [k, v] of fd.entries()) {
    if (k.startsWith(prefix) && STATUSES.includes(String(v))) out.push({ id: k.slice(prefix.length), status: String(v) });
  }
  return out;
}

/** Teachers (their own classes) and the admin can mark student attendance. The database rules enforce the class check. */
export async function markStudents(_prev: FormState, fd: FormData): Promise<FormState> {
  if (!FEATURES.attendance) throw new Error("Attendance is switched off.");
  const session = await getSessionProfile();
  if (!session || !["teacher", "admin"].includes(session.profile.role)) return { ok: false, message: "Not allowed" };
  const supabase = await createClient();
  const classId = Number(fd.get("class_id"));
  const date = String(fd.get("date") ?? "");
  if (!classId || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return { ok: false, message: "Invalid class or date" };
  if (date > todayIST()) return { ok: false, message: "You can't mark attendance for a future date" };

  const picked = collect(fd, "s_");
  const { data: roster } = await supabase.from("students").select("id").eq("class_id", classId).eq("active", true);
  const allowed = new Set((roster ?? []).map((r) => String(r.id)));
  const rows = picked
    .filter((p) => allowed.has(p.id))
    .map((p) => ({ student_id: Number(p.id), class_id: classId, attendance_date: date, status: p.status }));
  if (!rows.length) return { ok: false, message: "No students to save" };

  const { error } = await supabase.from("student_attendance").upsert(rows, { onConflict: "student_id,attendance_date" });
  if (error) return { ok: false, message: "Could not save attendance. Is this your class?" };
  revalidatePath("/teacher/attendance");
  revalidatePath("/admin/attendance/students");
  const absent = rows.filter((r) => r.status === "absent").length;
  return { ok: true, message: `Attendance saved for ${rows.length} students (${absent} absent).` };
}

/** Only the admin marks teacher attendance. */
export async function markTeachers(_prev: FormState, fd: FormData): Promise<FormState> {
  if (!FEATURES.attendance) throw new Error("Attendance is switched off.");
  const session = await getSessionProfile();
  if (!session || session.profile.role !== "admin") return { ok: false, message: "Not allowed" };
  const supabase = await createClient();
  const date = String(fd.get("date") ?? "");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return { ok: false, message: "Invalid date" };
  if (date > todayIST()) return { ok: false, message: "You can't mark attendance for a future date" };
  const rows = collect(fd, "t_").map((p) => ({ teacher_id: p.id, attendance_date: date, status: p.status }));
  if (!rows.length) return { ok: false, message: "No teachers to save" };
  const { error } = await supabase.from("teacher_attendance").upsert(rows, { onConflict: "teacher_id,attendance_date" });
  if (error) return { ok: false, message: "Could not save attendance" };
  revalidatePath("/admin/attendance");
  return { ok: true, message: `Teacher attendance saved for ${rows.length} teachers.` };
}
