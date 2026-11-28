import { CreateAdminForm, RemoveAdminButton, ResetAdminPasswordForm } from "@/components/AdminForms";
import { getSessionProfile } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";

export default async function Page() {
  const session = await getSessionProfile();
  const supabase = await createClient();
  const { data } = await supabase
    .from("profiles").select("id, full_name, login_email, created_at").eq("role", "admin").order("created_at");
  const admins = data ?? [];
  const meId = session?.user.id;
  const joined = (d: string) => new Date(d).toLocaleDateString("en-IN", { timeZone: "Asia/Kolkata", day: "numeric", month: "short", year: "numeric" });

  return (
    <section className="bg-indigo-50">
      <div className="mx-auto max-w-4xl space-y-8 px-4 py-10">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-amber-600">Admin</p>
          <h1 className="font-serif text-3xl font-bold text-indigo-950">Admins</h1>
          <p className="mt-1 text-sm text-slate-600">
            Everyone here can see and change all enquiries and student records. Give each person their own login.
          </p>
        </div>

        <div className="rounded-2xl bg-white p-5 shadow ring-1 ring-indigo-100">
          <h2 className="mb-3 font-semibold text-indigo-900">Add an admin</h2>
          <CreateAdminForm />
        </div>

        <div className="space-y-4">
          <h2 className="font-semibold text-indigo-900">Current admins ({admins.length})</h2>
          {admins.map((a) => {
            const isMe = a.id === meId;
            return (
              <div key={a.id} className="rounded-2xl bg-white p-5 shadow ring-1 ring-indigo-100">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-lg font-bold text-indigo-950">
                      {a.full_name}
                      {isMe && <span className="ml-2 rounded-full bg-amber-100 px-2.5 py-0.5 align-middle text-xs font-semibold text-amber-800">You</span>}
                    </p>
                    <p className="break-all text-sm text-slate-600">{a.login_email}</p>
                  </div>
                  <p className="text-xs text-slate-500">Added {joined(a.created_at)}</p>
                </div>
                <div className="mt-4 flex flex-wrap items-start justify-between gap-4 border-t border-slate-100 pt-3">
                  <ResetAdminPasswordForm userId={a.id} />
                  {!isMe && <RemoveAdminButton userId={a.id} name={a.full_name} />}
                </div>
              </div>
            );
          })}
        </div>

        <p className="text-xs text-slate-500">
          You cannot remove your own login, and the last admin can never be removed, so the school can never be locked out.
        </p>
      </div>
    </section>
  );
}
