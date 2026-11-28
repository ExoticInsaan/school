import Link from "next/link";
import DashboardShell from "@/components/DashboardShell";
import { requireRole } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { todayIST } from "@/lib/format";

export default async function Page() {
  const { profile, user } = await requireRole("teacher");
  const supabase = await createClient();
  const { data: mine } = await supabase
    .from("teacher_classes").select("class_id, classes(id, class_name, section)").eq("teacher_id", user.id);
  const classes = (mine ?? [])
    .map((m) => (Array.isArray(m.classes) ? m.classes[0] : m.classes))
    .filter(Boolean) as { id: number; class_name: string; section: string }[];
  const today = todayIST();

  const monthStart = today.slice(0, 8) + "01";
  const { data: myAtt } = await supabase
    .from("teacher_attendance").select("status").eq("teacher_id", user.id).gte("attendance_date", monthStart).lte("attendance_date", today);
  const tally = (s: string) => (myAtt ?? []).filter((a) => a.status === s).length;

  return (
    <DashboardShell title="Teacher dashboard" name={profile.full_name}>
      <div className="space-y-6">
        <div className="rounded-2xl bg-white p-6 shadow ring-1 ring-indigo-100">
          <h2 className="font-semibold text-indigo-900">Mark today’s attendance</h2>
          {classes.length === 0 && <p className="mt-2 text-sm text-slate-600">No class is assigned to you yet. Please ask the school office.</p>}
          <div className="mt-3 flex flex-wrap gap-3">
            {classes.map((c) => (
              <Link key={c.id} href={`/teacher/attendance?class=${c.id}&date=${today}`}
                className="btn-gold rounded-xl px-5 py-3 text-sm font-semibold text-indigo-950">
                Class {c.class_name}-{c.section}
              </Link>
            ))}
          </div>
        </div>
        <div className="rounded-2xl bg-white p-6 shadow ring-1 ring-indigo-100 text-sm text-slate-700">
          <h2 className="font-semibold text-indigo-900">My attendance this month</h2>
          <p className="mt-2">Present {tally("present")} · Absent {tally("absent")} · Late {tally("late")} · Leave {tally("leave")}</p>
        </div>
        <div className="rounded-2xl bg-white p-6 shadow ring-1 ring-indigo-100">
          <h2 className="font-semibold text-indigo-900">Fee status of my class</h2>
          <p className="mt-1 text-sm text-slate-600">See who has paid, to remind parents. View only.</p>
          <div className="mt-3 flex flex-wrap gap-3">
            {classes.map((c) => (
              <Link key={c.id} href={`/teacher/fees?class=${c.id}`}
                className="rounded-xl border border-indigo-300 px-5 py-3 text-sm font-semibold text-indigo-900 hover:bg-indigo-900 hover:text-white">
                Class {c.class_name}-{c.section}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
