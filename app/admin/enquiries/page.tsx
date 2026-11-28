import Link from "next/link";
import EnquiryStatusForm from "@/components/EnquiryStatusForm";
import DeleteEnquiryButton from "@/components/DeleteEnquiryButton";
import { createClient } from "@/lib/supabase/server";

const PAGE = 30;
const STATUSES = ["all", "new", "contacted", "visited", "admitted", "closed"];
const BADGE: Record<string, string> = {
  new: "bg-amber-100 text-amber-800", contacted: "bg-sky-100 text-sky-800", visited: "bg-indigo-100 text-indigo-800",
  admitted: "bg-green-100 text-green-800", closed: "bg-slate-200 text-slate-600",
};
const cap = (s: string | null) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : "");

export default async function Page({ searchParams }: { searchParams: Promise<{ status?: string; page?: string }> }) {
  const sp = await searchParams;
  const status = STATUSES.includes(sp.status ?? "") ? sp.status! : "all";
  const p = Math.max(1, Number(sp.page) || 1);
  const supabase = await createClient();
  let q = supabase.from("enquiries").select("*", { count: "exact" }).order("created_at", { ascending: false }).range((p - 1) * PAGE, p * PAGE - 1);
  if (status !== "all") q = q.eq("status", status);
  const { data: rows, count } = await q;
  const pages = Math.max(1, Math.ceil((count ?? 0) / PAGE));
  const when = (d: string) => new Date(d).toLocaleString("en-IN", { timeZone: "Asia/Kolkata", day: "numeric", month: "short", hour: "numeric", minute: "2-digit" });

  return (
    <section className="bg-indigo-50">
      <div className="mx-auto max-w-5xl space-y-6 px-4 py-10">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-amber-600">Admin</p>
          <h1 className="font-serif text-3xl font-bold text-indigo-950">Admission enquiries</h1>
          <p className="mt-1 text-sm text-slate-600">Sent from the Admission page of the website.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {STATUSES.map((s) => (
            <Link key={s} href={`/admin/enquiries?status=${s}`}
              className={`rounded-full px-4 py-1.5 text-sm font-semibold capitalize ${s === status ? "bg-indigo-900 text-white" : "bg-white text-indigo-900 ring-1 ring-indigo-200"}`}>
              {s}
            </Link>
          ))}
        </div>

        <div className="space-y-4">
          {(rows ?? []).map((e) => (
            <div key={e.id} className="rounded-2xl bg-white p-5 shadow ring-1 ring-indigo-100">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h2 className="text-lg font-bold text-indigo-950">{e.name}</h2>
                  <p className="text-sm text-slate-600">
                    {e.class_sought ?? "Class not given"}{e.academic_session ? ` · ${e.academic_session}` : ""}
                    {e.father_name || e.guardian_name || e.mother_name ? ` · ${e.father_name ?? e.guardian_name ?? e.mother_name}` : ""}
                  </p>
                </div>
                <div className="text-right text-xs text-slate-500">
                  <span className={`rounded-full px-3 py-1 text-xs font-bold capitalize ${BADGE[e.status]}`}>{e.status}</span>
                  <p className="mt-1">{when(e.created_at)}</p>
                </div>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-3 text-sm">
                <a href={`tel:+91${e.phone}`} className="rounded-full bg-indigo-900 px-4 py-1.5 font-semibold text-white">Call {e.phone}</a>
                <a href={`https://wa.me/91${e.whatsapp ?? e.phone}`} target="_blank" rel="noreferrer"
                  className="rounded-full bg-green-600 px-4 py-1.5 font-semibold text-white">WhatsApp</a>
                {e.admission_type === "boarding" && <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">Boarding</span>}
                {e.hostel_requirement && e.hostel_requirement !== "none" && (
                  <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">{cap(e.hostel_requirement)}&apos; hostel</span>
                )}
                {e.transport && <span className="rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-800">Needs transport</span>}
              </div>
              {e.message && <p className="mt-3 rounded-lg bg-slate-50 p-3 text-sm text-slate-700">{e.message}</p>}

              <details className="mt-3 text-sm">
                <summary className="cursor-pointer font-semibold text-indigo-900">All details</summary>
                <dl className="mt-2 grid gap-x-6 gap-y-1 sm:grid-cols-2">
                  {([
                    ["Date of birth", e.dob], ["Gender", cap(e.gender)], ["Medium", cap(e.medium)],
                    ["Previous school", e.previous_school], ["Last class", e.last_class],
                    ["Father", e.father_name], ["Mother", e.mother_name], ["Guardian", e.guardian_name], ["Relationship", e.relationship],
                    ["Father's occupation", e.father_occupation], ["Mother's occupation", e.mother_occupation],
                    ["WhatsApp", e.whatsapp], ["Alternate mobile", e.alt_mobile], ["Email", e.email],
                    ["Address", e.address], ["Village / Town", e.village], ["District", e.district], ["State", e.state], ["PIN", e.pin_code],
                  ] as [string, string | null][]).filter(([, v]) => v).map(([k, v]) => (
                    <div key={k} className="flex gap-2"><dt className="w-36 shrink-0 text-slate-500">{k}</dt><dd className="font-medium">{v}</dd></div>
                  ))}
                </dl>
              </details>

              <div className="mt-4 flex flex-wrap items-start justify-between gap-3 border-t border-slate-100 pt-3">
                <div className="min-w-0 flex-1"><EnquiryStatusForm id={e.id} status={e.status} note={e.admin_note ?? ""} /></div>
                <DeleteEnquiryButton id={e.id} name={e.name} />
              </div>
            </div>
          ))}
          {!rows?.length && <div className="rounded-2xl bg-white p-8 text-center text-slate-500 shadow ring-1 ring-indigo-100">No enquiries here yet.</div>}
        </div>

        <div className="flex items-center justify-between text-sm text-slate-600">
          <span>{count ?? 0} enquiries · page {p} of {pages}</span>
          <span className="space-x-3">
            {p > 1 && <Link className="font-semibold text-indigo-900" href={`?status=${status}&page=${p - 1}`}>← Newer</Link>}
            {p < pages && <Link className="font-semibold text-indigo-900" href={`?status=${status}&page=${p + 1}`}>Older →</Link>}
          </span>
        </div>
      </div>
    </section>
  );
}
