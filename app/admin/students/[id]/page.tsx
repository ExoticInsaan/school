import Link from "next/link";
import { notFound } from "next/navigation";
import { DeleteStudentForm, EditStudentForm, StatusButton } from "@/components/StudentManage";
import { createClient } from "@/lib/supabase/server";

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const sid = Number(id);
  if (!Number.isInteger(sid) || sid <= 0) notFound();
  const supabase = await createClient();
  const { data: s } = await supabase
    .from("students")
    .select("id, admission_no, roll_no, full_name, student_type, father_name, parent_phone, active, classes(class_name, section)")
    .eq("id", sid).maybeSingle();
  if (!s) notFound();
  const c = Array.isArray(s.classes) ? s.classes[0] : s.classes;

  return (
    <section className="bg-indigo-50">
      <div className="mx-auto max-w-3xl space-y-6 px-4 py-10">
        <div>
          <Link href="/admin/students" className="text-sm font-semibold text-indigo-900">← Back to students</Link>
          <div className="mt-2 flex flex-wrap items-center gap-3">
            <h1 className="font-serif text-3xl font-bold text-indigo-950">{s.full_name}</h1>
            {!s.active && <span className="rounded-full bg-slate-200 px-3 py-1 text-xs font-bold text-slate-700">Left</span>}
          </div>
        </div>

        <div className="rounded-2xl bg-white p-5 shadow ring-1 ring-indigo-100">
          <h2 className="mb-4 font-semibold text-indigo-900">Details</h2>
          <EditStudentForm
            s={{
              id: s.id, admission_no: s.admission_no, full_name: s.full_name,
              class_name: c?.class_name ?? "", section: c?.section ?? "A", roll_no: s.roll_no ?? "",
              student_type: s.student_type, father_name: s.father_name ?? "", parent_phone: s.parent_phone ?? "",
            }}
          />
        </div>

        <div className="rounded-2xl bg-white p-5 shadow ring-1 ring-indigo-100">
          <h2 className="font-semibold text-indigo-900">{s.active ? "Student left the school?" : "This student has left"}</h2>
          <p className="mb-3 mt-1 text-sm text-slate-600">
            {s.active
              ? "Hide them from the main list. Their record is kept and you can restore them any time."
              : "They are hidden from the main list. Restore them to show them again."}
          </p>
          <StatusButton id={s.id} active={s.active} />
        </div>

        <details className="group rounded-2xl bg-white p-5 shadow ring-1 ring-red-100">
          <summary className="cursor-pointer text-sm font-semibold text-red-700">Delete this student permanently</summary>
          <div className="mt-4"><DeleteStudentForm id={s.id} admissionNo={s.admission_no} /></div>
        </details>
      </div>
    </section>
  );
}
