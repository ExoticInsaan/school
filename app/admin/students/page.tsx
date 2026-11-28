import Link from "next/link";
import AddStudentForm from "@/components/AddStudentForm";
import { createClient } from "@/lib/supabase/server";

const PAGE = 50;

export default async function Page({ searchParams }: { searchParams: Promise<{ q?: string; page?: string }> }) {
  const { q = "", page = "1" } = await searchParams;
  const p = Math.max(1, Number(page) || 1);
  const supabase = await createClient();
  let query = supabase
    .from("students")
    .select("id, admission_no, roll_no, full_name, student_type, father_name, parent_phone, classes(class_name, section)", { count: "exact" })
    .order("admission_no")
    .range((p - 1) * PAGE, p * PAGE - 1);
  const term = q.replace(/[%,()]/g, "").trim();
  if (term) query = query.or(`full_name.ilike.%${term}%,admission_no.ilike.%${term}%,father_name.ilike.%${term}%,parent_phone.ilike.%${term}%`);
  const { data: students, count } = await query;
  const pages = Math.max(1, Math.ceil((count ?? 0) / PAGE));

  return (
    <section className="bg-indigo-50">
      <div className="mx-auto max-w-6xl space-y-8 px-4 py-10">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-amber-600">Admin</p>
            <h1 className="font-serif text-3xl font-bold text-indigo-950">Students</h1>
          </div>
          <Link href="/admin/students/upload" className="btn-gold rounded-full px-5 py-2 text-sm font-semibold text-indigo-950">
            Upload from Excel
          </Link>
        </div>

        <div className="rounded-2xl bg-white p-5 shadow ring-1 ring-indigo-100">
          <h2 className="mb-3 font-semibold text-indigo-900">Add one student</h2>
          <AddStudentForm />
        </div>

        <div className="rounded-2xl bg-white p-5 shadow ring-1 ring-indigo-100">
          <form className="mb-4 flex gap-2">
            <input name="q" defaultValue={q} placeholder="Search by name, admission number, father or phone"
              className="w-full max-w-sm rounded-lg border border-slate-300 px-3 py-2 text-sm" />
            <button className="rounded-lg bg-indigo-900 px-4 py-2 text-sm font-semibold text-white">Search</button>
          </form>
          <div className="space-y-3 md:hidden">
            {(students ?? []).map((s) => {
              const c = Array.isArray(s.classes) ? s.classes[0] : s.classes;
              return (
                <div key={s.id} className="rounded-xl border border-slate-200 p-4 text-sm">
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-bold text-indigo-950">{s.full_name}</p>
                    <span className="shrink-0 rounded-full bg-indigo-100 px-2.5 py-0.5 text-xs font-semibold capitalize text-indigo-900">{s.student_type}</span>
                  </div>
                  <p className="mt-1 text-slate-600">
                    Adm. {s.admission_no} · Class {c ? `${c.class_name}-${c.section}` : "—"}{s.roll_no ? ` · Roll ${s.roll_no}` : ""}
                  </p>
                  {(s.father_name || s.parent_phone) && (
                    <p className="mt-1 text-slate-600">
                      {s.father_name ?? ""}{" "}
                      {s.parent_phone && <a href={`tel:+91${s.parent_phone}`} className="font-semibold text-indigo-900 underline">{s.parent_phone}</a>}
                    </p>
                  )}
                </div>
              );
            })}
            {!students?.length && <p className="py-6 text-center text-slate-500">No students yet.</p>}
          </div>
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full text-left text-sm">
              <thead className="text-xs uppercase text-slate-500">
                <tr><th className="py-2">Admission no</th><th>Name</th><th>Class</th><th>Roll no</th><th>Father</th><th>Phone</th><th>Type</th></tr>
              </thead>
              <tbody>
                {(students ?? []).map((s) => {
                  const c = Array.isArray(s.classes) ? s.classes[0] : s.classes;
                  return (
                    <tr key={s.id} className="border-t border-slate-100">
                      <td className="py-2 font-medium">{s.admission_no}</td>
                      <td>{s.full_name}</td>
                      <td>{c ? `${c.class_name}-${c.section}` : "—"}</td>
                      <td>{s.roll_no ?? "—"}</td>
                      <td>{s.father_name ?? "—"}</td>
                      <td>{s.parent_phone ?? "—"}</td>
                      <td className="capitalize">{s.student_type}</td>
                    </tr>
                  );
                })}
                {!students?.length && (
                  <tr><td colSpan={7} className="py-6 text-center text-slate-500">No students yet.</td></tr>
                )}
              </tbody>
            </table>
          </div>
          <div className="mt-4 flex items-center justify-between text-sm text-slate-600">
            <span>{count ?? 0} students · page {p} of {pages}</span>
            <span className="space-x-2">
              {p > 1 && <Link className="font-semibold text-indigo-900" href={`?q=${encodeURIComponent(q)}&page=${p - 1}`}>← Previous</Link>}
              {p < pages && <Link className="font-semibold text-indigo-900" href={`?q=${encodeURIComponent(q)}&page=${p + 1}`}>Next →</Link>}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
