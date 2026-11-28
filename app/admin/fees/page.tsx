import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { rupees } from "@/lib/format";

export default async function Page({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q = "" } = await searchParams;
  const supabase = await createClient();
  const { data: sum } = await supabase.rpc("fee_summary");
  const s = (sum ?? {}) as { today?: number; month?: number; pending?: number; overdue?: number };

  const term = q.replace(/[%,()]/g, "").trim();
  let students: { id: number; admission_no: string; full_name: string; classes: { class_name: string; section: string } | { class_name: string; section: string }[] | null }[] = [];
  if (term) {
    const { data } = await supabase
      .from("students").select("id, admission_no, full_name, classes(class_name, section)")
      .or(`full_name.ilike.%${term}%,admission_no.ilike.%${term}%`).order("full_name").limit(20);
    students = data ?? [];
  }

  const cards = [
    { label: "Collected today", value: s.today },
    { label: "Collected this month", value: s.month },
    { label: "Total pending", value: s.pending },
    { label: "Overdue", value: s.overdue },
  ];
  return (
    <section className="bg-indigo-50">
      <div className="mx-auto max-w-6xl space-y-8 px-4 py-10">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-amber-600">Admin</p>
            <h1 className="font-serif text-3xl font-bold text-indigo-950">Fees</h1>
          </div>
          <Link href="/admin/fees/structure" className="rounded-full border border-indigo-300 px-5 py-2 text-sm font-semibold text-indigo-900 hover:bg-indigo-900 hover:text-white">
            Fee structure
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {cards.map((c) => (
            <div key={c.label} className="rounded-2xl bg-white p-5 shadow ring-1 ring-indigo-100">
              <p className="text-2xl font-bold text-indigo-900">{rupees(c.value ?? 0)}</p>
              <p className="mt-1 text-sm text-slate-600">{c.label}</p>
            </div>
          ))}
        </div>

        <div className="rounded-2xl bg-white p-5 shadow ring-1 ring-indigo-100">
          <h2 className="mb-3 font-semibold text-indigo-900">Record a payment — find the student</h2>
          <form className="flex gap-2">
            <input name="q" defaultValue={q} autoFocus placeholder="Type name or admission number"
              className="w-full max-w-md rounded-lg border border-slate-300 px-3 py-2 text-sm" />
            <button className="rounded-lg bg-indigo-900 px-4 py-2 text-sm font-semibold text-white">Search</button>
          </form>
          {term && (
            <ul className="mt-4 divide-y divide-slate-100">
              {students.map((st) => {
                const c = Array.isArray(st.classes) ? st.classes[0] : st.classes;
                return (
                  <li key={st.id}>
                    <Link href={`/admin/fees/${st.id}`} className="flex items-center justify-between py-3 hover:bg-indigo-50">
                      <span className="font-medium">{st.full_name} <span className="text-slate-500">· {st.admission_no}</span></span>
                      <span className="text-sm text-slate-500">{c ? `Class ${c.class_name}-${c.section}` : ""} →</span>
                    </Link>
                  </li>
                );
              })}
              {!students.length && <li className="py-4 text-sm text-slate-500">No student found.</li>}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
