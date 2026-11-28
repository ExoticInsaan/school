import Link from "next/link";
import StatusChip from "@/components/StatusChip";
import { requireRole } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { rupees } from "@/lib/format";

export default async function Page({ searchParams }: { searchParams: Promise<{ class?: string }> }) {
  const { user } = await requireRole("teacher");
  const sp = await searchParams;
  const supabase = await createClient();
  const { data: mine } = await supabase
    .from("teacher_classes").select("classes(id, class_name, section)").eq("teacher_id", user.id);
  const classes = (mine ?? [])
    .map((m) => (Array.isArray(m.classes) ? m.classes[0] : m.classes))
    .filter(Boolean) as { id: number; class_name: string; section: string }[];
  const current = classes.find((c) => c.id === Number(sp.class)) ?? classes[0];

  type Row = { id: number; name: string; adm: string; balance: number; status: string };
  let rows: Row[] = [];
  if (current) {
    const { data: students } = await supabase
      .from("students").select("id, full_name, admission_no").eq("class_id", current.id).eq("active", true).order("full_name");
    const ids = (students ?? []).map((s) => s.id);
    const { data: fees } = ids.length
      ? await supabase.from("fee_status").select("student_id, paid, balance, status").in("student_id", ids)
      : { data: [] };
    const by = new Map<number, { paid: number; balance: number; overdue: boolean; n: number }>();
    (fees ?? []).forEach((f) => {
      const e = by.get(f.student_id) ?? { paid: 0, balance: 0, overdue: false, n: 0 };
      e.paid += Number(f.paid); e.balance += Number(f.balance); e.n += 1;
      if (f.status === "OVERDUE") e.overdue = true;
      by.set(f.student_id, e);
    });
    rows = (students ?? []).map((s) => {
      const e = by.get(s.id);
      let status = "—";
      if (e) status = e.balance <= 0 ? "PAID" : e.overdue ? "OVERDUE" : e.paid > 0 ? "PARTIAL" : "PENDING";
      return { id: s.id, name: s.full_name, adm: s.admission_no, balance: e?.balance ?? 0, status };
    });
  }
  const pending = rows.filter((r) => ["OVERDUE", "PARTIAL", "PENDING"].includes(r.status)).length;

  return (
    <section className="bg-indigo-50">
      <div className="mx-auto max-w-3xl space-y-6 px-4 py-10">
        <Link href="/teacher" className="text-sm font-semibold text-indigo-900">← Back</Link>
        <h1 className="font-serif text-3xl font-bold text-indigo-950">Fee status</h1>
        {classes.length > 1 && (
          <div className="flex flex-wrap gap-2">
            {classes.map((c) => (
              <Link key={c.id} href={`/teacher/fees?class=${c.id}`}
                className={`rounded-full px-5 py-2 text-sm font-semibold ${c.id === current?.id ? "bg-indigo-900 text-white" : "bg-white text-indigo-900 ring-1 ring-indigo-200"}`}>
                {c.class_name}-{c.section}
              </Link>
            ))}
          </div>
        )}
        <div className="rounded-2xl bg-white p-5 shadow ring-1 ring-indigo-100">
          {!current && <p className="text-sm text-slate-600">No class is assigned to you yet.</p>}
          {current && (
            <>
              <p className="mb-3 text-sm text-slate-600">Class {current.class_name}-{current.section} · {rows.length} students · {pending} with fees pending. View only.</p>
              <ul className="divide-y divide-slate-100">
                {rows.map((r, i) => (
                  <li key={r.id} className="flex items-center justify-between py-2.5 text-sm">
                    <span><span className="mr-2 text-slate-400">{i + 1}.</span><span className="font-medium">{r.name}</span>
                      <span className="ml-2 text-xs text-slate-500">{r.adm}</span></span>
                    <span className="flex items-center gap-3">
                      {r.balance > 0 && <span className="text-slate-600">{rupees(r.balance)} due</span>}
                      <StatusChip status={r.status} />
                    </span>
                  </li>
                ))}
                {!rows.length && <li className="py-4 text-slate-500">There are no students in this class.</li>}
              </ul>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
