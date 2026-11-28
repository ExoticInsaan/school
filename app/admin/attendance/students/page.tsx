import Link from "next/link";
import AttendanceRoster from "@/components/AttendanceRoster";
import { markStudents } from "@/app/attendance/actions";
import { createClient } from "@/lib/supabase/server";
import { todayIST } from "@/lib/format";

export default async function Page({ searchParams }: { searchParams: Promise<{ class?: string; date?: string }> }) {
  const sp = await searchParams;
  const today = todayIST();
  const date = /^\d{4}-\d{2}-\d{2}$/.test(sp.date ?? "") && sp.date! <= today ? sp.date! : today;
  const supabase = await createClient();
  const { data: classes } = await supabase.from("classes").select("id, class_name, section").order("class_name").order("section");
  const classId = Number(sp.class) || classes?.[0]?.id;
  const current = classes?.find((c) => c.id === classId);

  let people: { id: string; name: string; sub: string }[] = [];
  const initial: Record<string, string> = {};
  let month: Record<string, { present: number; absent: number; late: number; leave: number }> = {};
  if (current) {
    const { data: students } = await supabase
      .from("students").select("id, full_name, admission_no").eq("class_id", current.id).eq("active", true).order("full_name");
    const { data: marked } = await supabase
      .from("student_attendance").select("student_id, status").eq("class_id", current.id).eq("attendance_date", date);
    (marked ?? []).forEach((m) => { initial[String(m.student_id)] = m.status; });
    const { data: stats } = await supabase.rpc("attendance_month", { p_class: current.id, p_from: date.slice(0, 8) + "01", p_to: date });
    month = Object.fromEntries((stats ?? []).map((r: { student_id: number; present: number; absent: number; late: number; leave: number }) => [String(r.student_id), r]));
    people = (students ?? []).map((s) => {
      const m = month[String(s.id)];
      const days = m ? m.present + m.absent + m.late + m.leave : 0;
      const pct = days ? Math.round(((m.present + m.late) / days) * 100) : null;
      return { id: String(s.id), name: s.full_name, sub: `${s.admission_no}${pct !== null ? ` · this month ${pct}% (${m.absent} absent)` : ""}` };
    });
  }

  return (
    <section className="bg-indigo-50">
      <div className="mx-auto max-w-3xl space-y-6 px-4 py-10">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-amber-600">Admin</p>
            <h1 className="font-serif text-3xl font-bold text-indigo-950">Student attendance</h1>
          </div>
          <Link href="/admin/attendance" className="rounded-full border border-indigo-300 px-5 py-2 text-sm font-semibold text-indigo-900 hover:bg-indigo-900 hover:text-white">
            Teacher attendance
          </Link>
        </div>
        <form className="flex flex-wrap items-end gap-3 rounded-2xl bg-white p-4 shadow ring-1 ring-indigo-100">
          <label className="text-sm">Class<br />
            <select name="class" defaultValue={classId} className="mt-1 rounded-lg border border-slate-300 px-3 py-2">
              {(classes ?? []).map((c) => <option key={c.id} value={c.id}>{c.class_name}-{c.section}</option>)}
            </select>
          </label>
          <label className="text-sm">Date<br />
            <input type="date" name="date" defaultValue={date} max={today} className="mt-1 rounded-lg border border-slate-300 px-3 py-2" />
          </label>
          <button className="rounded-lg bg-indigo-900 px-4 py-2 text-sm font-semibold text-white">Open</button>
        </form>
        <div className="rounded-2xl bg-white p-5 shadow ring-1 ring-indigo-100">
          {!current && <p className="text-sm text-slate-600">No classes yet. Add students first.</p>}
          {current && people.length === 0 && <p className="text-sm text-slate-600">There are no students in this class.</p>}
          {current && people.length > 0 && (
            <AttendanceRoster key={`${current.id}-${date}`} action={markStudents} people={people} initial={initial} prefix="s_"
              hidden={{ class_id: String(current.id), date }} submitLabel="Save attendance" />
          )}
        </div>
      </div>
    </section>
  );
}
