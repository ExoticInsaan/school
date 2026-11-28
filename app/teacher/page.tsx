import DashboardShell from "@/components/DashboardShell";
import { requireRole } from "@/lib/auth";

export default async function Page() {
  const { profile } = await requireRole("teacher");
  return (
    <DashboardShell title="Teacher dashboard" name={profile.full_name}>
      <div className="rounded-2xl bg-white p-6 shadow ring-1 ring-indigo-100 text-slate-700">
        Login works. The teacher pages (fees and attendance) come in the next steps.
      </div>
    </DashboardShell>
  );
}
