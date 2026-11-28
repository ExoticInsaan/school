"use server";

import { revalidatePath } from "next/cache";
import { requireRole } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { authAdmin } from "@/lib/authAdmin";
import { admissionToEmail } from "@/lib/loginId";
import { parseClass } from "@/lib/classes";
import { FEATURES } from "@/lib/features";

export type StudentRow = {
  admission_no: string;
  student_name: string;
  roll_no?: string;
  class_name: string;
  section?: string;
  type?: string;
  parent_name?: string;
  parent_phone?: string;
  password?: string;
  sibling_of?: string;
};

export type ImportResult = {
  admission_no: string;
  student_name: string;
  status: "created" | "skipped" | "error";
  password?: string;
  message?: string;
};

const CHARS = "abcdefghjkmnpqrstuvwxyzABCDEFGHJKMNPQRSTUVWXYZ23456789";
function randomPassword(len = 8) {
  const bytes = crypto.getRandomValues(new Uint8Array(len));
  return Array.from(bytes, (b) => CHARS[b % CHARS.length]).join("");
}

async function importOne(
  db: Awaited<ReturnType<typeof createClient>>,
  row: StudentRow,
  classCache: Map<string, number>
): Promise<ImportResult> {
  const admission_no = String(row.admission_no ?? "").trim();
  const student_name = String(row.student_name ?? "").trim();
  const base = { admission_no, student_name };
  const { class_name, section } = parseClass(row.class_name, row.section);
  const type = String(row.type ?? "school").trim().toLowerCase() || "school";

  if (!admission_no || !student_name || !class_name)
    return { ...base, status: "error", message: "Admission no, student name and class are required" };
  if (!["school", "hostel", "both"].includes(type))
    return { ...base, status: "error", message: "Type must be school, hostel or both" };

  // class (create if new)
  const ckey = `${class_name}|${section}`;
  let classId = classCache.get(ckey);
  if (!classId) {
    const { data: existing } = await db
      .from("classes").select("id").eq("class_name", class_name).eq("section", section).maybeSingle();
    if (existing) classId = existing.id;
    else {
      const { data: created, error } = await db
        .from("classes").insert({ class_name, section }).select("id").single();
      if (error || !created) return { ...base, status: "error", message: "Could not create class" };
      classId = created.id;
    }
    classCache.set(ckey, classId!);
  }

  const { data: dup } = await db.from("students").select("id").eq("admission_no", admission_no).maybeSingle();
  if (dup) return { ...base, status: "skipped", message: "Admission number already exists" };

  const parent_name = String(row.parent_name ?? "").trim() || `Parent of ${student_name}`;
  const parent_phone = String(row.parent_phone ?? "").trim() || null;
  const sibling = String(row.sibling_of ?? "").trim();
  const father_name = String(row.parent_name ?? "").trim() || null;

  // Admin-only mode: just keep the student's record (with father's name and phone). No login is created.
  if (!FEATURES.parentPortal) {
    const { error } = await db.from("students").insert({
      admission_no, full_name: student_name, roll_no: String(row.roll_no ?? "").trim() || null,
      class_id: classId, student_type: type, father_name, parent_phone, parent_id: null,
    });
    if (error) return { ...base, status: "error", message: "Could not save student" };
    return { ...base, status: "created" };
  }

  // Same father name + same phone as an existing parent login = brother/sister, share that login.
  let matchedParentId: string | null = null;
  if (!sibling && parent_phone) {
    const esc = parent_name.replace(/[\\%_]/g, "\\$&");
    const { data: match } = await db.from("profiles").select("id")
      .eq("role", "parent").eq("phone", parent_phone).ilike("full_name", esc).limit(1);
    matchedParentId = match?.[0]?.id ?? null;
  }

  let parentId: string | null = null;
  let newPassword: string | undefined;
  let createdUserId: string | null = null;

  if (sibling) {
    const { data: sib } = await db.from("students").select("parent_id").eq("admission_no", sibling).maybeSingle();
    if (!sib?.parent_id)
      return { ...base, status: "error", message: `Sibling admission number ${sibling} not found` };
    parentId = sib.parent_id;
  } else if (matchedParentId) {
    parentId = matchedParentId;
  } else {
    const email = admissionToEmail(admission_no);
    const password = String(row.password ?? "").trim() || randomPassword();
    const created = await authAdmin.createUser(email, password);
    if (!created.id)
      return { ...base, status: "error", message: created.error ?? "Could not create parent login" };
    createdUserId = created.id;
    const { error: pErr } = await db.from("profiles").insert({
      id: created.id, role: "parent", full_name: parent_name, phone: parent_phone, login_email: email,
    });
    if (pErr) {
      await authAdmin.deleteUser(created.id);
      return { ...base, status: "error", message: "Could not save parent profile" };
    }
    parentId = created.id;
    newPassword = password;
  }

  const { error: sErr } = await db.from("students").insert({
    admission_no, full_name: student_name, roll_no: String(row.roll_no ?? "").trim() || null, class_id: classId, student_type: type, parent_id: parentId, father_name, parent_phone,
  });
  if (sErr) {
    if (createdUserId) await authAdmin.deleteUser(createdUserId);
    return { ...base, status: "error", message: "Could not save student" };
  }
  return {
    ...base, status: "created", password: newPassword,
    message: newPassword ? undefined : "Linked to the existing parent login",
  };
}

/** Imports up to ~25 rows per call; the upload page sends batches. */
export async function importStudents(rows: StudentRow[]): Promise<ImportResult[]> {
  await requireRole("admin");
  const db = await createClient();
  const cache = new Map<string, number>();
  const results: ImportResult[] = [];
  for (const row of rows.slice(0, 50)) {
    try {
      results.push(await importOne(db, row, cache));
    } catch {
      results.push({
        admission_no: String(row.admission_no ?? ""),
        student_name: String(row.student_name ?? ""),
        status: "error",
        message: "Unexpected error",
      });
    }
  }
  revalidatePath("/admin/students");
  return results;
}

/** Called once after a spreadsheet import so new students get their fees. */
export async function applyFeesAfterImport() {
  await requireRole("admin");
  if (!FEATURES.fees) return;
  await (await createClient()).rpc("apply_fee_structure", {});
  revalidatePath("/admin/fees");
}

export type FormState = { ok?: boolean; message?: string; password?: string } | null;

export async function addStudent(_prev: FormState, fd: FormData): Promise<FormState> {
  await requireRole("admin");
  const db = await createClient();
  const [r] = await (async () => {
    const row: StudentRow = {
      admission_no: String(fd.get("admission_no") ?? ""),
      student_name: String(fd.get("student_name") ?? ""),
      roll_no: String(fd.get("roll_no") ?? ""),
      class_name: String(fd.get("class_name") ?? ""),
      section: String(fd.get("section") ?? "A"),
      type: String(fd.get("type") ?? "school"),
      parent_name: String(fd.get("parent_name") ?? ""),
      parent_phone: String(fd.get("parent_phone") ?? ""),
      password: String(fd.get("password") ?? ""),
      sibling_of: String(fd.get("sibling_of") ?? ""),
    };
    return [await importOne(db, row, new Map())];
  })();
  if (r.status === "created" && FEATURES.fees) await db.rpc("apply_fee_structure", {});
  revalidatePath("/admin/students");
  if (r.status === "created")
    return {
      ok: true,
      password: FEATURES.parentPortal ? r.password : undefined,
      message: !FEATURES.parentPortal
        ? "Student added."
        : r.password
        ? `Student added. Parent login: admission number ${r.admission_no}, password below.`
        : "Student added and linked to the existing parent login.",
    };
  return { ok: false, message: r.message };
}

export async function createTeacher(_prev: FormState, fd: FormData): Promise<FormState> {
  await requireRole("admin");
  if (!FEATURES.teachers) return { ok: false, message: "Teacher logins are switched off." };
  const db = await createClient();
  const full_name = String(fd.get("full_name") ?? "").trim();
  const email = String(fd.get("email") ?? "").trim().toLowerCase();
  const phone = String(fd.get("phone") ?? "").trim() || null;
  const password = String(fd.get("password") ?? "").trim() || randomPassword();
  const classIds = fd.getAll("class_ids").map((v) => Number(v)).filter(Boolean);
  if (!full_name || !email) return { ok: false, message: "Name and email are required" };

  const created = await authAdmin.createUser(email, password);
  if (!created.id) return { ok: false, message: created.error ?? "Could not create login" };
  const { error: pErr } = await db.from("profiles").insert({
    id: created.id, role: "teacher", full_name, phone, login_email: email,
  });
  if (pErr) {
    await authAdmin.deleteUser(created.id);
    return { ok: false, message: "Could not save teacher profile" };
  }
  if (classIds.length)
    await db.from("teacher_classes").insert(classIds.map((class_id) => ({ teacher_id: created.id!, class_id })));
  revalidatePath("/admin/accounts");
  return { ok: true, password, message: `Teacher created. Login email: ${email}. Password below.` };
}

export async function resetPassword(_prev: FormState, fd: FormData): Promise<FormState> {
  await requireRole("admin");
  if (!FEATURES.teachers && !FEATURES.parentPortal) return { ok: false, message: "Logins are switched off." };
  const db = await createClient();
  const userId = String(fd.get("user_id") ?? "");
  const password = String(fd.get("password") ?? "").trim() || randomPassword();
  if (password.length < 6) return { ok: false, message: "Password must be at least 6 characters" };
  const r = await authAdmin.setPassword(userId, password);
  if (r.error) return { ok: false, message: r.error };
  return { ok: true, password, message: "New password:" };
}

// ---------------------------------------------------------------- admins

const MIN_ADMIN_PASSWORD = 8;

/** Adds another admin. Only a signed-in admin can reach this. */
export async function createAdmin(_prev: FormState, fd: FormData): Promise<FormState> {
  await requireRole("admin");
  const db = await createClient();
  const full_name = String(fd.get("full_name") ?? "").trim();
  const email = String(fd.get("email") ?? "").trim().toLowerCase();
  const typed = String(fd.get("password") ?? "").trim();
  if (!full_name || !email) return { ok: false, message: "Name and email are required" };
  if (!email.includes("@")) return { ok: false, message: "Please enter a valid email" };
  if (typed && typed.length < MIN_ADMIN_PASSWORD)
    return { ok: false, message: `Password must be at least ${MIN_ADMIN_PASSWORD} characters` };
  const password = typed || randomPassword(10);

  const created = await authAdmin.createUser(email, password);
  if (!created.id) return { ok: false, message: created.error ?? "Could not create login" };
  const { error: pErr } = await db.from("profiles").insert({
    id: created.id, role: "admin", full_name, login_email: email,
  });
  if (pErr) {
    await authAdmin.deleteUser(created.id);
    return { ok: false, message: "Could not save the admin" };
  }
  revalidatePath("/admin/admins");
  return { ok: true, password, message: `Admin added. Login email: ${email}. Password (share it privately):` };
}

/** Sets a new password for an admin (yourself or another admin). */
export async function resetAdminPassword(_prev: FormState, fd: FormData): Promise<FormState> {
  await requireRole("admin");
  const db = await createClient();
  const userId = String(fd.get("user_id") ?? "");
  const typed = String(fd.get("password") ?? "").trim();
  if (typed && typed.length < MIN_ADMIN_PASSWORD)
    return { ok: false, message: `Password must be at least ${MIN_ADMIN_PASSWORD} characters` };
  const { data: target } = await db.from("profiles").select("role").eq("id", userId).maybeSingle();
  if (target?.role !== "admin") return { ok: false, message: "Admin not found" };
  const password = typed || randomPassword(10);
  const r = await authAdmin.setPassword(userId, password);
  if (r.error) return { ok: false, message: r.error };
  return { ok: true, password, message: "New password:" };
}

/** Removes another admin. You cannot remove yourself, and the last admin can never be removed. */
export async function removeAdmin(_prev: FormState, fd: FormData): Promise<FormState> {
  const { user } = await requireRole("admin");
  const db = await createClient();
  const userId = String(fd.get("user_id") ?? "");
  if (userId === user.id) return { ok: false, message: "You cannot remove your own login" };
  const { data: target } = await db.from("profiles").select("role").eq("id", userId).maybeSingle();
  if (target?.role !== "admin") return { ok: false, message: "Admin not found" };
  const r = await authAdmin.deleteUser(userId);
  if (r.error) return { ok: false, message: r.error };
  revalidatePath("/admin/admins");
  return { ok: true, message: "Admin removed." };
}
