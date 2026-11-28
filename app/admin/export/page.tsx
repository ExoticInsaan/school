import { createClient } from "@/lib/supabase/server";
import { todayIST } from "@/lib/format";
import { FEATURES } from "@/lib/features";

type Item = { kind: string; title: string; text: string; usesDates: boolean; usesClass?: boolean; on: boolean };
const ITEMS: Item[] = [
  { kind: "students", title: "Students & parents", text: "Every student with class, roll number, father’s name and phone. Always the full list.", usesDates: false, on: true },
  { kind: "fees", title: "Fees", text: "Each fee per student: amount, paid, balance and status. Filtered by due date.", usesDates: true, on: FEATURES.fees },
  { kind: "payments", title: "Payments", text: "Every payment received, with receipt number and mode. Reversed payments are marked. Filtered by payment date.", usesDates: true, on: FEATURES.fees },
  { kind: "attendance", title: "Student attendance", text: "Day-by-day attendance plus a summary per student. Very large, so choose a class or a short period.", usesDates: true, usesClass: true, on: FEATURES.attendance },
  { kind: "teacher-attendance", title: "Teacher attendance", text: "Day-by-day attendance of teachers.", usesDates: true, on: FEATURES.attendance },
  { kind: "enquiries", title: "Admission enquiries", text: "All details from the online admission form, with status and notes.", usesDates: true, on: true },
].filter((i) => i.on);

// Indian school year runs April to March.
function academicYear(today: string) {
  const y = Number(today.slice(0, 4));
  const start = Number(today.slice(5, 7)) >= 4 ? y : y - 1;
  return { label: `${start}-${String(start + 1).slice(2)}`, from: `${start}-04-01`, to: `${start + 1}-03-31` };
}

export default async function Page({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  const supabase = await createClient();
  const { data: classes } = await supabase.from("classes").select("id, class_name, section").order("id");
  const today = todayIST();
  const ay = academicYear(today);
  const prev = academicYear(`${Number(ay.from.slice(0, 4)) - 1}-06-01`);
  const input = "rounded-lg border border-slate-300 px-3 py-2 text-sm";
  const btn = "rounded-lg bg-indigo-900 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-800";

  return (
    <section className="bg-indigo-50">
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-10">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-amber-600">Admin</p>
          <h1 className="font-serif text-3xl font-bold text-indigo-950">Export to Excel</h1>
          <p className="mt-1 text-sm text-slate-600">Download the school’s records as Excel files, for backup or to archive an old year.</p>
        </div>

        {error && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700 ring-1 ring-red-200">{error}</p>}

        <form method="get" action="/admin/export/download" className="space-y-6">
          <div className="rounded-2xl bg-white p-5 shadow ring-1 ring-indigo-100">
            <h2 className="mb-1 font-semibold text-indigo-900">1. Choose the period</h2>
            <p className="mb-3 text-xs text-slate-500">
              Current school year is {ay.label} ({ay.from} to {ay.to}); last year was {prev.label} ({prev.from} to {prev.to}). Leave both dates empty for all records.
            </p>
            <div className="flex flex-wrap items-end gap-4">
              <label className="text-sm text-slate-600">From<br /><input type="date" name="from" defaultValue={ay.from} className={input} /></label>
              <label className="text-sm text-slate-600">To<br /><input type="date" name="to" defaultValue={ay.to} className={input} /></label>
              {FEATURES.attendance && <label className="text-sm text-slate-600">Class (attendance only)<br />
                <select name="class" className={input} defaultValue="">
                  <option value="">All classes</option>
                  {(classes ?? []).map((c) => <option key={c.id} value={c.id}>{c.class_name}-{c.section}</option>)}
                </select>
              </label>}
            </div>
          </div>

          <div className="rounded-2xl bg-white p-5 shadow ring-1 ring-indigo-100">
            <h2 className="mb-3 font-semibold text-indigo-900">2. Download</h2>
            <div className="grid gap-4 md:grid-cols-2">
              {ITEMS.map((i) => (
                <div key={i.kind} className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200 p-4">
                  <div>
                    <p className="font-semibold text-indigo-900">{i.title}</p>
                    <p className="mt-1 text-sm text-slate-600">{i.text}</p>
                  </div>
                  <button name="kind" value={i.kind} className={btn + " self-start"}>Download Excel</button>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-amber-50 p-5 shadow ring-1 ring-amber-200">
            <h2 className="font-semibold text-indigo-900">Full backup (one file)</h2>
            <p className="mt-1 text-sm text-slate-700">
              Students and admission enquiries in one workbook, one sheet each.
            </p>
            <button name="kind" value="backup" className={btn + " mt-3"}>Download full backup</button>
          </div>
        </form>

        <p className="text-xs text-slate-500">
          Tip: before deleting an old year from the database, download its files here and keep them somewhere safe (Google Drive or a pen drive). The free database plan has no automatic backups.
        </p>
      </div>
    </section>
  );
}
