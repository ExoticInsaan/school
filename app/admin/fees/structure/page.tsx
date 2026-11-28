import Link from "next/link";
import { ApplyAllForm, StructureForm } from "@/components/FeeForms";
import { removeStructure } from "@/app/admin/fees/actions";
import { createClient } from "@/lib/supabase/server";
import { fmtDate, rupees } from "@/lib/format";

export default async function Page() {
  const supabase = await createClient();
  const { data: classes } = await supabase.from("classes").select("id, class_name, section").order("class_name");
  const { data: rows } = await supabase
    .from("fee_structure").select("id, fee_head, amount, due_date, student_type, classes(class_name, section)")
    .order("due_date");
  return (
    <section className="bg-indigo-50">
      <div className="mx-auto max-w-6xl space-y-8 px-4 py-10">
        <div>
          <Link href="/admin/fees" className="text-sm font-semibold text-indigo-900">← Back to fees</Link>
          <h1 className="mt-2 font-serif text-3xl font-bold text-indigo-950">Fee structure</h1>
          <p className="mt-1 text-sm text-slate-600">
            Set a fee once. It is added to every matching student (school fees go to school students, hostel fees to hostel students;
            “School + Hostel” students get both).
          </p>
        </div>

        <div className="rounded-2xl bg-white p-5 shadow ring-1 ring-indigo-100">
          <h2 className="mb-3 font-semibold text-indigo-900">Add a fee</h2>
          <StructureForm classes={(classes ?? []).map((c) => ({ id: c.id, label: `${c.class_name}-${c.section}` }))} />
        </div>

        <div className="rounded-2xl bg-white p-5 shadow ring-1 ring-indigo-100">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-semibold text-indigo-900">Current fees</h2>
            <ApplyAllForm />
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="text-xs uppercase text-slate-500">
                <tr><th className="py-2">Fee</th><th>Amount</th><th>Due</th><th>For</th><th>Classes</th><th></th></tr>
              </thead>
              <tbody>
                {(rows ?? []).map((r) => {
                  const c = Array.isArray(r.classes) ? r.classes[0] : r.classes;
                  return (
                    <tr key={r.id} className="border-t border-slate-100">
                      <td className="py-2 font-medium">{r.fee_head}</td>
                      <td>{rupees(r.amount)}</td>
                      <td>{fmtDate(r.due_date)}</td>
                      <td className="capitalize">{r.student_type}</td>
                      <td>{c ? `${c.class_name}-${c.section}` : "All"}</td>
                      <td>
                        <form action={removeStructure}>
                          <input type="hidden" name="id" value={r.id} />
                          <button className="text-xs font-semibold text-red-600 hover:underline">Remove</button>
                        </form>
                      </td>
                    </tr>
                  );
                })}
                {!rows?.length && <tr><td colSpan={6} className="py-6 text-center text-slate-500">No fees set yet.</td></tr>}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-slate-500">
            Removing a fee here does not take it away from students who already have it. Use “Add fees to new students”
            after adding new students.
          </p>
        </div>
      </div>
    </section>
  );
}
