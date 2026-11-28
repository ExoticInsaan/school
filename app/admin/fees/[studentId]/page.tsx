import Link from "next/link";
import { notFound } from "next/navigation";
import { ExtraFeeForm, PaymentForm, ReverseForm } from "@/components/FeeForms";
import { createClient } from "@/lib/supabase/server";
import { fmtDate, rupees, STATUS_STYLE, todayIST } from "@/lib/format";

export default async function Page({ params }: { params: Promise<{ studentId: string }> }) {
  const { studentId } = await params;
  const id = Number(studentId);
  if (!id) notFound();
  const supabase = await createClient();
  const { data: student } = await supabase
    .from("students").select("id, admission_no, full_name, student_type, classes(class_name, section)").eq("id", id).single();
  if (!student) notFound();
  const c = Array.isArray(student.classes) ? student.classes[0] : student.classes;

  const { data: fees } = await supabase.from("fee_status").select("*").eq("student_id", id).order("due_date");
  const { data: pays } = await supabase
    .from("payments").select("id, amount, mode, paid_on, receipt_no, reversed, reversal_note, fee_items(fee_head)")
    .eq("student_id", id).order("created_at", { ascending: false });

  const total = (fees ?? []).reduce((a, f) => a + Number(f.amount), 0);
  const paid = (fees ?? []).reduce((a, f) => a + Number(f.paid), 0);
  const open = (fees ?? []).filter((f) => Number(f.balance) > 0);
  const today = todayIST();

  return (
    <section className="bg-indigo-50">
      <div className="mx-auto max-w-6xl space-y-8 px-4 py-10">
        <div>
          <Link href="/admin/fees" className="text-sm font-semibold text-indigo-900">← Back to fees</Link>
          <h1 className="mt-2 font-serif text-3xl font-bold text-indigo-950">{student.full_name}</h1>
          <p className="text-sm text-slate-600">
            Admission no {student.admission_no} · Class {c ? `${c.class_name}-${c.section}` : "—"} · <span className="capitalize">{student.student_type}</span>
          </p>
        </div>

        <div className="grid grid-cols-3 gap-4">
          {[["Total fees", total], ["Paid", paid], ["Balance", total - paid]].map(([l, v]) => (
            <div key={l as string} className="rounded-2xl bg-white p-4 shadow ring-1 ring-indigo-100">
              <p className="text-xl font-bold text-indigo-900">{rupees(v as number)}</p>
              <p className="text-sm text-slate-600">{l as string}</p>
            </div>
          ))}
        </div>

        <div className="rounded-2xl bg-white p-5 shadow ring-1 ring-indigo-100">
          <h2 className="mb-3 font-semibold text-indigo-900">Fees</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="text-xs uppercase text-slate-500">
                <tr><th className="py-2">Fee</th><th>Amount</th><th>Paid</th><th>Balance</th><th>Due</th><th>Status</th></tr>
              </thead>
              <tbody>
                {(fees ?? []).map((f) => (
                  <tr key={f.fee_item_id} className="border-t border-slate-100">
                    <td className="py-2 font-medium">{f.fee_head}</td>
                    <td>{rupees(f.amount)}</td><td>{rupees(f.paid)}</td><td>{rupees(f.balance)}</td>
                    <td>{fmtDate(f.due_date)}</td>
                    <td><span className={`rounded-full px-3 py-1 text-xs font-bold ${STATUS_STYLE[f.status]}`}>{f.status}</span></td>
                  </tr>
                ))}
                {!fees?.length && <tr><td colSpan={6} className="py-6 text-center text-slate-500">No fees assigned yet. Set the fee structure first.</td></tr>}
              </tbody>
            </table>
          </div>
        </div>

        {open.length > 0 && (
          <div className="rounded-2xl bg-white p-5 shadow ring-1 ring-amber-300">
            <h2 className="mb-3 font-semibold text-indigo-900">Record a payment</h2>
            <PaymentForm studentId={id} today={today}
              items={open.map((f) => ({ id: f.fee_item_id, label: f.fee_head, balance: Number(f.balance) }))} />
          </div>
        )}

        <div className="rounded-2xl bg-white p-5 shadow ring-1 ring-indigo-100">
          <h2 className="mb-3 font-semibold text-indigo-900">Payment history</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="text-xs uppercase text-slate-500">
                <tr><th className="py-2">Date</th><th>Fee</th><th>Amount</th><th>Mode</th><th>Receipt</th><th></th></tr>
              </thead>
              <tbody>
                {(pays ?? []).map((p) => {
                  const fi = Array.isArray(p.fee_items) ? p.fee_items[0] : p.fee_items;
                  return (
                    <tr key={p.id} className={`border-t border-slate-100 align-top ${p.reversed ? "text-slate-400 line-through" : ""}`}>
                      <td className="py-2">{fmtDate(p.paid_on)}</td>
                      <td>{fi?.fee_head}</td>
                      <td>{rupees(p.amount)}</td>
                      <td className="uppercase">{p.mode}</td>
                      <td>{p.reversed ? p.receipt_no : <a className="font-semibold text-indigo-900 underline" href={`/receipt/${p.id}`} target="_blank">{p.receipt_no} (PDF)</a>}</td>
                      <td className="no-underline">
                        {p.reversed ? <span className="text-xs italic text-red-500 no-underline">Reversed: {p.reversal_note}</span>
                          : <ReverseForm paymentId={p.id} studentId={id} />}
                      </td>
                    </tr>
                  );
                })}
                {!pays?.length && <tr><td colSpan={6} className="py-6 text-center text-slate-500">No payments yet.</td></tr>}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-slate-500">Payments are never deleted. A mistake is reversed with a reason, so the record stays.</p>
        </div>

        <div className="rounded-2xl bg-white p-5 shadow ring-1 ring-indigo-100">
          <h2 className="mb-3 font-semibold text-indigo-900">Add an extra fee for this student only</h2>
          <ExtraFeeForm studentId={id} today={today} />
        </div>
      </div>
    </section>
  );
}
