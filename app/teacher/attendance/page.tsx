import Link from "next/link";
import AttendanceRoster from "@/components/AttendanceRoster";
import { markStudents } from "@/app/attendance/actions";
import { requireRole } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { todayIST } from "@/lib/format";

export default async function Page({ searchParams }: { searchParams: Promise<{ class?: string; date?: string }> }) {
  const { user } = await requireRole("teacher");
  const sp = await searchParams;
  const today = todayIST();
  const date = /^\d{4}-\d{2}-\d{2}$/.test(sp.date ?? "") && sp.date! <= today ? sp.date! : today;
  const supabase = await createClient();

  const { data: mine } = await supabase
    .from("teacher_classes").select("classes(id, class_name, section)").eq("teacher_id", user.id);
  const classes = (mine ?? [])
    .map((m) => (Array.isArray(m.classes) ? m.classes[0] : m.classes))
    .filter(Boolean) as { id: number; class_name: string; section: string }[];
  const classId = Number(sp.class) || classes[0]?.id;
  const current = classes.find((c) => c.id === classId);

  let people: { id: string; name: string; sub: string }[] = [];
  const initial: Record<string, string> = {};
  if (current) {
    const { data: students } = await supabase
      .from("students").select("id, full_name, admission_no").eq("class_id", current.id).eq("active", true).order("full_name");
    people = (students ?? []).map((s) => ({ id: String(s.id), name: s.full_name, sub: s.admission_no }));
    const { data: marked } = await supabase
      .from("student_attendance").select("student_id, status").eq("class_id", current.id).eq("attendance_date", date);
    (marked ?? []).forEach((m) => { initial[String(m.student_id)] = m.status; });
  }

  return (
    <section className="bg-indigo-50">
      <div className="mx-auto max-w-3xl space-y-6 px-4 py-10">
        <Link href="/teacher" className="text-sm font-semibold text-indigo-900">← Back</Link>
        <h1 className="font-serif text-3xl font-bold text-indigo-950">Student attendance</h1>

        <form className="flex flex-wrap items-end gap-3 rounded-2xl bg-white p-4 shadow ring-1 ring-indigo-100">
          <label className="text-sm">Class<br />
            <select name="class" defaultValue={classId} className="mt-1 rounded-lg border border-slate-300 px-3 py-2">
              {classes.map((c) => <option key={c.id} value={c.id}>{c.class_name}-{c.section}</option>)}
            </select>
          </label>
          <label className="text-sm">Date<br />
            <input type="date" name="date" defaultValue={date} max={today} className="mt-1 rounded-lg border border-slate-300 px-3 py-2" />
          </label>
          <button className="rounded-lg bg-indigo-900 px-4 py-2 text-sm font-semibold text-white">Open</button>
        </form>

        <div className="rounded-2xl bg-white p-5 shadow ring-1 ring-indigo-100">
          {!current && <p className="text-sm text-slate-600">No class is assigned to you yet.</p>}
          {current && people.length === 0 && <p className="text-sm text-slate-600">There are no students in this class.</p>}
          {current && people.length > 0 && (
            <>
              {Object.keys(initial).length > 0 && <p className="mb-3 text-xs text-green-700">Attendance already saved for this date — you can change and save again.</p>}
              <AttendanceRoster key={`${current.id}-${date}`} action={markStudents} people={people} initial={initial} prefix="s_"
                hidden={{ class_id: String(current.id), date }} submitLabel="Save attendance" />
            </>
          )}
        </div>
      </div>
    </section>
  );
}
