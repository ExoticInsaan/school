import { redirect } from "next/navigation";
import DashboardShell from "@/components/DashboardShell";
import { getSessionProfile } from "@/lib/auth";
import { FEATURES } from "@/lib/features";

// After login everyone lands here and is sent to their own dashboard.
export default async function Portal() {
  const session = await getSessionProfile();
  if (!session) redirect("/login");
  const { role, full_name } = session.profile;
  const enabled =
    role === "admin" ||
    (role === "teacher" && FEATURES.teachers) ||
    (role === "parent" && FEATURES.parentPortal);
  if (enabled) redirect(`/${role}`);
  return (
    <DashboardShell title="School portal" name={full_name}>
      <div className="rounded-2xl bg-white p-6 text-slate-700 shadow ring-1 ring-indigo-100">
        This online portal is currently open to the school office only. Please contact the school office for any help.
      </div>
    </DashboardShell>
  );
}
