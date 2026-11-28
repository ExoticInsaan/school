import Link from "next/link";
import AttendanceRoster from "@/components/AttendanceRoster";
import { markTeachers } from "@/app/attendance/actions";
import { createClient } from "@/lib/supabase/server";
import { todayIST } from "@/lib/format";

export default async function Page({ searchParams }: { searchParams: Promise<{ date?: string }> }) {
  const sp = await searchParams;
  const today = todayIST();
  const date = /^\d{4}-\d{2}-\d{2}$/.test(sp.date ?? "") && sp.date! <= today ? sp.date! : today;
  const supabase = await createClient();
  const { data: teachers } = await supabase
    .from("profiles").select("id, full_name").eq("role", "teacher").order("full_name");
  const { data: marked } = await supabase.from("teacher_attendance").select("teacher_id, status").eq("attendance_date", date);
  const initial: Record<string, string> = {};
  (marked ?? []).forEach((m) => { initial[m.teacher_id] = m.status; });

  return (
    <section className="bg-indigo-50">
      <div className="mx-auto max-w-3xl space-y-6 px-4 py-10">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-amber-600">Admin</p>
            <h1 className="font-serif text-3xl font-bold text-indigo-950">Teacher attendance</h1>
          </div>
          <Link href="/admin/attendance/students" className="rounded-full border border-indigo-300 px-5 py-2 text-sm font-semibold text-indigo-900 hover:bg-indigo-900 hover:text-white">
            Student attendance
          </Link>
        </div>
        <form className="flex items-end gap-3 rounded-2xl bg-white p-4 shadow ring-1 ring-indigo-100">
          <label className="text-sm">Date<br />
            <input type="date" name="date" defaultValue={date} max={today} className="mt-1 rounded-lg border border-slate-300 px-3 py-2" />
          </label>
          <button className="rounded-lg bg-indigo-900 px-4 py-2 text-sm font-semibold text-white">Open</button>
        </form>
        <div className="rounded-2xl bg-white p-5 shadow ring-1 ring-indigo-100">
          {!teachers?.length && <p className="text-sm text-slate-600">No teachers yet. Create teacher logins first (Teachers & Logins).</p>}
          {!!teachers?.length && (
            <AttendanceRoster key={date} action={markTeachers} prefix="t_" hidden={{ date }} initial={initial}
              people={teachers.map((t) => ({ id: t.id, name: t.full_name }))} submitLabel="Save teacher attendance" />
          )}
        </div>
      </div>
    </section>
  );
}
