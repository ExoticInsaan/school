import CreateTeacherForm from "@/components/CreateTeacherForm";
import ResetPasswordForm from "@/components/ResetPasswordForm";
import { createClient } from "@/lib/supabase/server";

export default async function Page({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q = "" } = await searchParams;
  const supabase = await createClient();
  const { data: classes } = await supabase.from("classes").select("id, class_name, section").order("class_name");
  const term = q.replace(/[%,()]/g, "").trim();
  let query = supabase
    .from("profiles").select("id, role, full_name, phone, login_email")
    .in("role", ["teacher", "parent"]).order("role").order("full_name").limit(50);
  if (term) query = query.or(`full_name.ilike.%${term}%,login_email.ilike.%${term}%`);
  const { data: people } = await query;

  return (
    <section className="bg-indigo-50">
      <div className="mx-auto max-w-6xl space-y-8 px-4 py-10">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-amber-600">Admin</p>
          <h1 className="font-serif text-3xl font-bold text-indigo-950">Teachers & Logins</h1>
        </div>

        <div className="rounded-2xl bg-white p-5 shadow ring-1 ring-indigo-100">
          <h2 className="mb-3 font-semibold text-indigo-900">Create a teacher login</h2>
          <CreateTeacherForm classes={(classes ?? []).map((c) => ({ id: c.id, label: `${c.class_name}-${c.section}` }))} />
        </div>

        <div className="rounded-2xl bg-white p-5 shadow ring-1 ring-indigo-100">
          <h2 className="mb-3 font-semibold text-indigo-900">Find a login / reset a password</h2>
          <form className="mb-4 flex gap-2">
            <input name="q" defaultValue={q} placeholder="Search by name or admission number"
              className="w-full max-w-sm rounded-lg border border-slate-300 px-3 py-2 text-sm" />
            <button className="rounded-lg bg-indigo-900 px-4 py-2 text-sm font-semibold text-white">Search</button>
          </form>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="text-xs uppercase text-slate-500">
                <tr><th className="py-2">Name</th><th>Role</th><th>Login</th><th>Reset password</th></tr>
              </thead>
              <tbody>
                {(people ?? []).map((p) => (
                  <tr key={p.id} className="border-t border-slate-100 align-top">
                    <td className="py-2 font-medium">{p.full_name}</td>
                    <td className="capitalize">{p.role}</td>
                    <td>{p.role === "parent" ? (p.login_email ?? "").replace("@parents.example.com", "").toUpperCase() : p.login_email}</td>
                    <td><ResetPasswordForm userId={p.id} /></td>
                  </tr>
                ))}
                {!people?.length && <tr><td colSpan={4} className="py-6 text-center text-slate-500">No logins found.</td></tr>}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-slate-500">Showing up to 50. Use search to find a specific person.</p>
        </div>
      </div>
    </section>
  );
}
