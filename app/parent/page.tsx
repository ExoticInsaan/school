import Link from "next/link";
import DashboardShell from "@/components/DashboardShell";
import StatusChip from "@/components/StatusChip";
import { requireRole } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { fmtDate, rupees, todayIST } from "@/lib/format";

const DAY_STYLE: Record<string, string> = {
  present: "bg-green-600 text-white",
  absent: "bg-red-600 text-white",
  late: "bg-amber-500 text-white",
  leave: "bg-sky-600 text-white",
};

export default async function Page({ searchParams }: { searchParams: Promise<{ child?: string; month?: string }> }) {
  const { profile } = await requireRole("parent");
  const sp = await searchParams;
  const supabase = await createClient();

  // Row-level security returns only this parent's own children.
  const { data: kids } = await supabase
    .from("students")
    .select("id, admission_no, full_name, student_type, classes(class_name, section)")
    .order("full_name");
  const children = kids ?? [];
  const child = children.find((k) => String(k.id) === sp.child) ?? children[0];

  if (!child) {
    return (
      <DashboardShell title="Parent dashboard" name={profile.full_name}>
        <div className="rounded-2xl bg-white p-6 shadow ring-1 ring-indigo-100 text-slate-700">
          No student is linked to this login yet. Please contact the school office.
        </div>
      </DashboardShell>
    );
  }

  const cls = Array.isArray(child.classes) ? child.classes[0] : child.classes;
  const today = todayIST();
  const thisMonth = today.slice(0, 7);
  const month = /^\d{4}-(0[1-9]|1[0-2])$/.test(sp.month ?? "") && sp.month! <= thisMonth ? sp.month! : thisMonth;
  const [y, m] = month.split("-").map(Number);
  const start = `${month}-01`;
  const end = `${month}-${String(new Date(y, m, 0).getDate()).padStart(2, "0")}`;
  const prev = new Date(y, m - 2, 1);
  const next = new Date(y, m, 1);
  const ym = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;

  const [{ data: fees }, { data: pays }, { data: att }] = await Promise.all([
    supabase.from("fee_status").select("*").eq("student_id", child.id).order("due_date"),
    supabase.from("payments").select("id, amount, mode, paid_on, receipt_no, fee_items(fee_head)")
      .eq("student_id", child.id).eq("reversed", false).order("paid_on", { ascending: false }),
    supabase.from("student_attendance").select("attendance_date, status")
      .eq("student_id", child.id).gte("attendance_date", start).lte("attendance_date", end).order("attendance_date"),
  ]);

  const total = (fees ?? []).reduce((a, f) => a + Number(f.amount), 0);
  const paid = (fees ?? []).reduce((a, f) => a + Number(f.paid), 0);
  const count = (s: string) => (att ?? []).filter((a) => a.status === s).length;
  const days = att?.length ?? 0;
  const pct = days ? Math.round(((count("present") + count("late")) / days) * 100) : null;
  const monthLabel = new Date(y, m - 1, 1).toLocaleDateString("en-IN", { month: "long", year: "numeric" });
  const link = (extra: string) => `/parent?child=${child.id}${extra}`;

  return (
    <DashboardShell title="Parent dashboard" name={profile.full_name}>
      <div className="space-y-6">
        {children.length > 1 && (
          <div className="flex flex-wrap gap-2">
            {children.map((k) => (
              <Link key={k.id} href={`/parent?child=${k.id}`}
                className={`rounded-full px-5 py-2 text-sm font-semibold ${k.id === child.id ? "bg-indigo-900 text-white" : "bg-white text-indigo-900 ring-1 ring-indigo-200"}`}>
                {k.full_name}
              </Link>
            ))}
          </div>
        )}

        <div className="rounded-2xl bg-white p-6 shadow ring-1 ring-indigo-100">
          <h2 className="font-serif text-2xl font-bold text-indigo-950">{child.full_name}</h2>
          <p className="text-sm text-slate-600">
            Class {cls ? `${cls.class_name}-${cls.section}` : "—"} · Admission no {child.admission_no} · <span className="capitalize">{child.student_type}</span>
          </p>
          <div className="mt-4 grid grid-cols-3 gap-3 text-center">
            {[["Total fees", total], ["Paid", paid], ["Balance", total - paid]].map(([l, v]) => (
              <div key={l as string} className="rounded-xl bg-indigo-50 p-3">
                <p className="text-lg font-bold text-indigo-900">{rupees(v as number)}</p>
                <p className="text-xs text-slate-600">{l as string}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow ring-1 ring-indigo-100">
          <h2 className="mb-3 font-semibold text-indigo-900">Fees</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="text-xs uppercase text-slate-500">
                <tr><th className="py-2">Fee</th><th>Amount</th><th>Paid</th><th>Balance</th><th>Due date</th><th>Status</th></tr>
              </thead>
              <tbody>
                {(fees ?? []).map((f) => (
                  <tr key={f.fee_item_id} className="border-t border-slate-100">
                    <td className="py-2 font-medium">{f.fee_head}</td>
                    <td>{rupees(f.amount)}</td><td>{rupees(f.paid)}</td><td>{rupees(f.balance)}</td>
                    <td>{fmtDate(f.due_date)}</td>
                    <td><StatusChip status={f.status} /></td>
                  </tr>
                ))}
                {!fees?.length && <tr><td colSpan={6} className="py-6 text-center text-slate-500">No fees have been added yet.</td></tr>}
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow ring-1 ring-indigo-100">
          <h2 className="mb-3 font-semibold text-indigo-900">Payments &amp; receipts</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="text-xs uppercase text-slate-500">
                <tr><th className="py-2">Date</th><th>Fee</th><th>Amount</th><th>Mode</th><th>Receipt</th></tr>
              </thead>
              <tbody>
                {(pays ?? []).map((p) => {
                  const fi = Array.isArray(p.fee_items) ? p.fee_items[0] : p.fee_items;
                  return (
                    <tr key={p.id} className="border-t border-slate-100">
                      <td className="py-2">{fmtDate(p.paid_on)}</td>
                      <td>{fi?.fee_head}</td>
                      <td>{rupees(p.amount)}</td>
                      <td className="uppercase">{p.mode}</td>
                      <td><a className="font-semibold text-indigo-900 underline" href={`/receipt/${p.id}`} target="_blank">Download PDF</a></td>
                    </tr>
                  );
                })}
                {!pays?.length && <tr><td colSpan={5} className="py-6 text-center text-slate-500">No payments yet.</td></tr>}
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow ring-1 ring-indigo-100">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-semibold text-indigo-900">Attendance — {monthLabel}</h2>
            <span className="space-x-3 text-sm font-semibold text-indigo-900">
              <Link href={link(`&month=${ym(prev)}`)}>← Earlier</Link>
              {month < thisMonth && <Link href={link(`&month=${ym(next)}`)}>Later →</Link>}
            </span>
          </div>
          {days === 0 ? (
            <p className="text-sm text-slate-500">No attendance recorded for this month.</p>
          ) : (
            <>
              <p className="mb-3 text-sm text-slate-700">
                Present {count("present")} · Absent {count("absent")} · Late {count("late")} · Leave {count("leave")}
                {pct !== null && <> · <b>{pct}% attendance</b></>}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {(att ?? []).map((a) => (
                  <span key={a.attendance_date} title={`${fmtDate(a.attendance_date)} — ${a.status}`}
                    className={`flex h-9 w-9 items-center justify-center rounded-lg text-xs font-bold ${DAY_STYLE[a.status]}`}>
                    {Number(a.attendance_date.slice(8))}
                  </span>
                ))}
              </div>
              <p className="mt-3 text-xs text-slate-500">
                <span className="text-green-700">■ Present</span> · <span className="text-red-600">■ Absent</span> · <span className="text-amber-600">■ Late</span> · <span className="text-sky-700">■ Leave</span>
              </p>
            </>
          )}
        </div>
      </div>
    </DashboardShell>
  );
}
