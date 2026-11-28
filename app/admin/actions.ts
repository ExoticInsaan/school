"use server";

import { revalidatePath } from "next/cache";
import { requireRole } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { admissionToEmail } from "@/lib/loginId";
import { parseClass } from "@/lib/classes";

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
  db: ReturnType<typeof createAdminClient>,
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
    const { data: u, error } = await db.auth.admin.createUser({ email, password, email_confirm: true });
    if (error || !u.user)
      return { ...base, status: "error", message: error?.message ?? "Could not create parent login" };
    createdUserId = u.user.id;
    const { error: pErr } = await db.from("profiles").insert({
      id: u.user.id, role: "parent", full_name: parent_name, phone: parent_phone, login_email: email,
    });
    if (pErr) {
      await db.auth.admin.deleteUser(u.user.id);
      return { ...base, status: "error", message: "Could not save parent profile" };
    }
    parentId = u.user.id;
    newPassword = password;
  }

  const { error: sErr } = await db.from("students").insert({
    admission_no, full_name: student_name, roll_no: String(row.roll_no ?? "").trim() || null, class_id: classId, student_type: type, parent_id: parentId,
  });
  if (sErr) {
    if (createdUserId) await db.auth.admin.deleteUser(createdUserId);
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
  const db = createAdminClient();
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
  await createAdminClient().rpc("apply_fee_structure", {});
  revalidatePath("/admin/fees");
}

export type FormState = { ok?: boolean; message?: string; password?: string } | null;

export async function addStudent(_prev: FormState, fd: FormData): Promise<FormState> {
  await requireRole("admin");
  const db = createAdminClient();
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
  if (r.status === "created") await db.rpc("apply_fee_structure", {});
  revalidatePath("/admin/students");
  if (r.status === "created")
    return {
      ok: true,
      password: r.password,
      message: r.password
        ? `Student added. Parent login: admission number ${r.admission_no}, password below.`
        : "Student added and linked to the existing parent login.",
    };
  return { ok: false, message: r.message };
}

export async function createTeacher(_prev: FormState, fd: FormData): Promise<FormState> {
  await requireRole("admin");
  const db = createAdminClient();
  const full_name = String(fd.get("full_name") ?? "").trim();
  const email = String(fd.get("email") ?? "").trim().toLowerCase();
  const phone = String(fd.get("phone") ?? "").trim() || null;
  const password = String(fd.get("password") ?? "").trim() || randomPassword();
  const classIds = fd.getAll("class_ids").map((v) => Number(v)).filter(Boolean);
  if (!full_name || !email) return { ok: false, message: "Name and email are required" };

  const { data: u, error } = await db.auth.admin.createUser({ email, password, email_confirm: true });
  if (error || !u.user) return { ok: false, message: error?.message ?? "Could not create login" };
  const { error: pErr } = await db.from("profiles").insert({
    id: u.user.id, role: "teacher", full_name, phone, login_email: email,
  });
  if (pErr) {
    await db.auth.admin.deleteUser(u.user.id);
    return { ok: false, message: "Could not save teacher profile" };
  }
  if (classIds.length)
    await db.from("teacher_classes").insert(classIds.map((class_id) => ({ teacher_id: u.user!.id, class_id })));
  revalidatePath("/admin/accounts");
  return { ok: true, password, message: `Teacher created. Login email: ${email}. Password below.` };
}

export async function resetPassword(_prev: FormState, fd: FormData): Promise<FormState> {
  await requireRole("admin");
  const db = createAdminClient();
  const userId = String(fd.get("user_id") ?? "");
  const password = String(fd.get("password") ?? "").trim() || randomPassword();
  if (password.length < 6) return { ok: false, message: "Password must be at least 6 characters" };
  const { error } = await db.auth.admin.updateUserById(userId, { password });
  if (error) return { ok: false, message: error.message };
  return { ok: true, password, message: "New password:" };
}
