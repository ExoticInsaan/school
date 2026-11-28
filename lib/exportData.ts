import "server-only";
import type { createClient } from "@/lib/supabase/server";
import { FEATURES } from "@/lib/features";

type Db = Awaited<ReturnType<typeof createClient>>;

type Cell = string | number | boolean | null | { value: string; fontWeight: "bold" };
export type Sheet = { sheet: string; data: Cell[][]; columns: { width: number }[] };
export type ExportFile = { name: string; sheets: Sheet[] };
export type ExportRange = { from?: string; to?: string; classId?: number };

/** Largest number of database rows one download may hold. Keeps the server from running out of memory. */
export const MAX_ROWS = 100_000;
const PAGE = 1000; // the database returns at most 1000 rows per request, so we read in pages

export class ExportError extends Error {}

type Page<T> = PromiseLike<{ data: T[] | null; error: { message: string } | null }>;

async function fetchAll<T>(build: (from: number, to: number) => Page<T>): Promise<T[]> {
  const out: T[] = [];
  for (let from = 0; ; from += PAGE) {
    const { data, error } = await build(from, from + PAGE - 1);
    if (error) throw new ExportError(error.message);
    out.push(...(data ?? []));
    if (out.length > MAX_ROWS) {
      throw new ExportError(
        `That is more than ${MAX_ROWS.toLocaleString("en-IN")} rows for one file. Pick a shorter date range or a single class and try again.`
      );
    }
    if (!data || data.length < PAGE) break;
  }
  return out;
}

const bold = (value: string) => ({ value, fontWeight: "bold" as const });
const header = (labels: string[]) => labels.map(bold);
const widths = (...w: number[]) => w.map((width) => ({ width }));
const clean = (v: unknown) => (v === null || v === undefined ? "" : String(v));
const first = <T,>(v: T | T[] | null | undefined): T | null => (Array.isArray(v) ? (v[0] ?? null) : (v ?? null));
const className = (c?: { class_name: string; section: string } | null) => (c ? `${c.class_name}-${c.section}` : "");

type ClassRow = { id: number; class_name: string; section: string };
type StudentRow = {
  id: number; admission_no: string; full_name: string; class_id: number | null;
  student_type: string | null; parent_id: string | null; active: boolean; created_at: string; roll_no: string | null;
  father_name: string | null; parent_phone: string | null;
};
type ProfileRow = { id: string; role: string; full_name: string; phone: string | null; login_email: string | null };

async function loadClasses(db: Db) {
  const { data } = await db.from("classes").select("id, class_name, section").order("id");
  return new Map(((data ?? []) as ClassRow[]).map((c) => [c.id, c]));
}
const loadStudents = (db: Db) =>
  fetchAll<StudentRow>((a, b) =>
    db.from("students")
      .select("id, admission_no, full_name, class_id, student_type, parent_id, active, created_at, roll_no, father_name, parent_phone")
      .order("id").range(a, b) as unknown as Page<StudentRow>);
const loadProfiles = (db: Db, role: "parent" | "teacher") =>
  fetchAll<ProfileRow>((a, b) =>
    db.from("profiles").select("id, role, full_name, phone, login_email").eq("role", role).order("id").range(a, b) as unknown as Page<ProfileRow>);

function dateFilter<Q extends { gte: (c: string, v: string) => Q; lte: (c: string, v: string) => Q }>(q: Q, col: string, r: ExportRange) {
  if (r.from) q = q.gte(col, r.from);
  if (r.to) q = q.lte(col, r.to);
  return q;
}

// ---------------------------------------------------------------- sheets

export async function studentsSheet(db: Db): Promise<Sheet> {
  const [students, classes, parents] = await Promise.all([
    loadStudents(db), loadClasses(db), FEATURES.parentPortal ? loadProfiles(db, "parent") : Promise.resolve([] as ProfileRow[]),
  ]);
  const parentById = new Map(parents.map((p) => [p.id, p]));
  const rows = students
    .map((s) => ({ s, c: s.class_id ? classes.get(s.class_id) : undefined, p: s.parent_id ? parentById.get(s.parent_id) : undefined }))
    .sort((x, y) => className(x.c).localeCompare(className(y.c), "en", { numeric: true }) || x.s.full_name.localeCompare(y.s.full_name));
  return {
    sheet: "Students",
    columns: widths(16, 28, 10, 10, 10, 28, 16, 18, 8, 14),
    data: [
      header(["Admission No", "Student Name", "Class", "Section", "Roll No", "Father / Parent Name", "Phone", "Type", "Active", "Admitted On"]),
      ...rows.map(({ s, c, p }) => [
        s.admission_no, s.full_name, c?.class_name ?? "", c?.section ?? "", clean(s.roll_no),
        s.father_name ?? p?.full_name ?? "", clean(s.parent_phone ?? p?.phone), clean(s.student_type), s.active ? "Yes" : "No", s.created_at.slice(0, 10),
      ]),
    ],
  };
}

export async function feesSheet(db: Db, r: ExportRange): Promise<Sheet> {
  type FeeRow = { fee_item_id: number; student_id: number; fee_head: string; amount: number; paid: number; balance: number; due_date: string | null; status: string };
  const [fees, students, classes] = await Promise.all([
    fetchAll<FeeRow>((a, b) =>
      dateFilter(db.from("fee_status").select("fee_item_id, student_id, fee_head, amount, paid, balance, due_date, status"), "due_date", r)
        .order("student_id").order("fee_item_id").range(a, b) as unknown as Page<FeeRow>),
    loadStudents(db), loadClasses(db),
  ]);
  const byId = new Map(students.map((s) => [s.id, s]));
  return {
    sheet: "Fees",
    columns: widths(16, 28, 10, 22, 14, 12, 12, 12, 12),
    data: [
      header(["Admission No", "Student Name", "Class", "Fee", "Due Date", "Amount", "Paid", "Balance", "Status"]),
      ...fees.map((f) => {
        const s = byId.get(f.student_id);
        return [
          s?.admission_no ?? "", s?.full_name ?? "", className(s?.class_id ? classes.get(s.class_id) : null),
          f.fee_head, clean(f.due_date), Number(f.amount), Number(f.paid), Number(f.balance), f.status,
        ];
      }),
    ],
  };
}

export async function paymentsSheet(db: Db, r: ExportRange): Promise<Sheet> {
  type PayRow = {
    amount: number; mode: string; paid_on: string; receipt_no: string; reversed: boolean; reversal_note: string | null;
    students: { admission_no: string; full_name: string; classes: { class_name: string; section: string } | { class_name: string; section: string }[] | null } | null;
    fee_items: { fee_head: string } | { fee_head: string }[] | null;
  };
  const pays = await fetchAll<PayRow>((a, b) =>
    dateFilter(
      db.from("payments").select("amount, mode, paid_on, receipt_no, reversed, reversal_note, students(admission_no, full_name, classes(class_name, section)), fee_items(fee_head)"),
      "paid_on", r,
    ).order("paid_on").order("id").range(a, b) as unknown as Page<PayRow>);
  return {
    sheet: "Payments",
    columns: widths(16, 12, 16, 28, 10, 22, 12, 10, 12, 28),
    data: [
      header(["Receipt No", "Date", "Admission No", "Student Name", "Class", "Fee", "Amount", "Mode", "Status", "Reversal Note"]),
      ...pays.map((p) => {
        const st = first(p.students);
        return [
          p.receipt_no, p.paid_on, st?.admission_no ?? "", st?.full_name ?? "", className(first(st?.classes)),
          first(p.fee_items)?.fee_head ?? "", Number(p.amount), String(p.mode).toUpperCase(), p.reversed ? "REVERSED" : "Received", clean(p.reversal_note),
        ];
      }),
    ],
  };
}

export async function feeStructureSheet(db: Db): Promise<Sheet> {
  const [classes, { data }] = await Promise.all([loadClasses(db), db.from("fee_structure").select("class_id, student_type, fee_head, amount, due_date").order("class_id")]);
  const rows = (data ?? []) as { class_id: number; student_type: string | null; fee_head: string; amount: number; due_date: string | null }[];
  return {
    sheet: "Fee structure",
    columns: widths(10, 16, 24, 12, 14),
    data: [
      header(["Class", "Type", "Fee", "Amount", "Due Date"]),
      ...rows.map((f) => [className(classes.get(f.class_id)), clean(f.student_type), f.fee_head, Number(f.amount), clean(f.due_date)]),
    ],
  };
}

export async function enquiriesSheet(db: Db, r: ExportRange): Promise<Sheet> {
  const COLS: [string, string, number][] = [
    ["created_at", "Received On", 12], ["name", "Child's Name", 24], ["status", "Status", 12], ["phone", "Phone", 14], ["whatsapp", "WhatsApp", 14],
    ["alt_mobile", "Alt. Mobile", 14], ["email", "Email", 26], ["dob", "Date of Birth", 12], ["gender", "Gender", 9],
    ["class_sought", "Class Sought", 12], ["academic_session", "Session", 10], ["medium", "Medium", 10], ["admission_type", "Admission Type", 14],
    ["hostel_requirement", "Hostel", 10], ["transport", "Transport", 10], ["father_name", "Father", 22], ["mother_name", "Mother", 22],
    ["guardian_name", "Guardian", 22], ["relationship", "Relationship", 12], ["father_occupation", "Father's Occupation", 18],
    ["mother_occupation", "Mother's Occupation", 18], ["previous_school", "Previous School", 24], ["last_class", "Last Class", 10],
    ["address", "Address", 30], ["village", "Village", 16], ["district", "District", 16], ["state", "State", 14], ["pin_code", "PIN", 9],
    ["interested_in", "Interested In", 14], ["message", "Message", 40], ["admin_note", "Admin Note", 30],
  ];
  const rows = await fetchAll<Record<string, unknown>>((a, b) =>
    dateFilter(db.from("enquiries").select(COLS.map((c) => c[0]).join(", ")), "created_at", {
      // created_at has a time of day, so make the range cover whole days in Indian time
      from: r.from ? `${r.from}T00:00:00+05:30` : undefined,
      to: r.to ? `${r.to}T23:59:59.999+05:30` : undefined,
    }).order("id").range(a, b) as unknown as Page<Record<string, unknown>>);
  return {
    sheet: "Enquiries",
    columns: COLS.map((c) => ({ width: c[2] })),
    data: [
      header(COLS.map((c) => c[1])),
      ...rows.map((row) => COLS.map(([key]) => {
        const v = row[key];
        if (typeof v === "boolean") return v ? "Yes" : "No";
        return key === "created_at" ? clean(v).slice(0, 10) : clean(v);
      })),
    ],
  };
}

/** One sheet of day-by-day rows and one sheet counting each student's days by status. */
export async function studentAttendanceSheets(db: Db, r: ExportRange): Promise<Sheet[]> {
  type Att = { student_id: number; class_id: number; attendance_date: string; status: string };
  const [rows, students, classes] = await Promise.all([
    fetchAll<Att>((a, b) => {
      let q = db.from("student_attendance").select("student_id, class_id, attendance_date, status");
      if (r.classId) q = q.eq("class_id", r.classId);
      return dateFilter(q, "attendance_date", r).order("attendance_date").order("id").range(a, b) as unknown as Page<Att>;
    }),
    loadStudents(db), loadClasses(db),
  ]);
  const byId = new Map(students.map((s) => [s.id, s]));
  const statuses = [...new Set(rows.map((x) => x.status))].sort();

  const detail: Sheet = {
    sheet: "Attendance",
    columns: widths(12, 10, 10, 16, 28, 12),
    data: [
      header(["Date", "Class", "Roll No", "Admission No", "Student Name", "Status"]),
      ...rows.map((x) => {
        const s = byId.get(x.student_id);
        return [x.attendance_date, className(classes.get(x.class_id)), clean(s?.roll_no), s?.admission_no ?? "", s?.full_name ?? "", x.status];
      }),
    ],
  };

  const counts = new Map<number, Record<string, number>>();
  for (const x of rows) {
    const c = counts.get(x.student_id) ?? {};
    c[x.status] = (c[x.status] ?? 0) + 1;
    counts.set(x.student_id, c);
  }
  const summaryRows = [...counts.entries()]
    .map(([id, c]) => ({ s: byId.get(id), c }))
    .sort((x, y) => (x.s?.admission_no ?? "").localeCompare(y.s?.admission_no ?? "", "en", { numeric: true }));
  const summary: Sheet = {
    sheet: "Summary per student",
    columns: widths(16, 28, 10, ...statuses.map(() => 12), 10),
    data: [
      header(["Admission No", "Student Name", "Class", ...statuses, "Total days"]),
      ...summaryRows.map(({ s, c }) => [
        s?.admission_no ?? "", s?.full_name ?? "", className(s?.class_id ? classes.get(s.class_id) : null),
        ...statuses.map((st) => c[st] ?? 0), Object.values(c).reduce((a, b) => a + b, 0),
      ]),
    ],
  };
  return [detail, summary];
}

export async function teacherAttendanceSheet(db: Db, r: ExportRange): Promise<Sheet> {
  type Att = { teacher_id: string; attendance_date: string; status: string };
  const [rows, teachers] = await Promise.all([
    fetchAll<Att>((a, b) =>
      dateFilter(db.from("teacher_attendance").select("teacher_id, attendance_date, status"), "attendance_date", r)
        .order("attendance_date").order("id").range(a, b) as unknown as Page<Att>),
    loadProfiles(db, "teacher"),
  ]);
  const byId = new Map(teachers.map((t) => [t.id, t]));
  return {
    sheet: "Teacher attendance",
    columns: widths(12, 28, 16, 12),
    data: [
      header(["Date", "Teacher", "Phone", "Status"]),
      ...rows.map((x) => [x.attendance_date, byId.get(x.teacher_id)?.full_name ?? "", clean(byId.get(x.teacher_id)?.phone), x.status]),
    ],
  };
}

// ---------------------------------------------------------------- whole files

const rangeLabel = (r: ExportRange) => (r.from || r.to ? `${r.from ?? "start"} to ${r.to ?? "today"}` : "all dates");

export async function buildExport(db: Db, kind: string, r: ExportRange, today: string): Promise<ExportFile> {
  switch (kind) {
    case "students": return { name: `students-${today}`, sheets: [await studentsSheet(db)] };
    case "fees": if (!FEATURES.fees) throw new ExportError("Unknown export."); return { name: `fees-${today}`, sheets: [await feesSheet(db, r)] };
    case "payments": if (!FEATURES.fees) throw new ExportError("Unknown export."); return { name: `payments-${today}`, sheets: [await paymentsSheet(db, r)] };
    case "enquiries": return { name: `enquiries-${today}`, sheets: [await enquiriesSheet(db, r)] };
    case "attendance": if (!FEATURES.attendance) throw new ExportError("Unknown export."); return { name: `student-attendance-${today}`, sheets: await studentAttendanceSheets(db, r) };
    case "teacher-attendance": if (!FEATURES.attendance) throw new ExportError("Unknown export."); return { name: `teacher-attendance-${today}`, sheets: [await teacherAttendanceSheet(db, r)] };
    case "backup": {
      const sheets = await Promise.all([
        studentsSheet(db),
        ...(FEATURES.fees ? [feesSheet(db, r), paymentsSheet(db, r), feeStructureSheet(db)] : []),
        enquiriesSheet(db, r),
        ...(FEATURES.attendance ? [teacherAttendanceSheet(db, r)] : []),
      ]);
      const readme: Sheet = {
        sheet: "Read me",
        columns: widths(100),
        data: [
          [bold("School data backup")],
          [`Created on ${today}.`],
          [`Enquiries cover: ${rangeLabel(r)}. The students list is always complete.`],
        ],
      };
      return { name: `school-backup-${today}`, sheets: [readme, ...sheets] };
    }
    default:
      throw new ExportError("Unknown export.");
  }
}
