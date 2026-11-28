import Link from "next/link";
import { requireRole } from "@/lib/auth";
import { FEATURES } from "@/lib/features";

const links = [
  { href: "/admin", label: "Dashboard", on: true },
  { href: "/admin/enquiries", label: "Enquiries", on: true },
  { href: "/admin/students", label: "Students", on: true },
  { href: "/admin/fees", label: "Fees", on: FEATURES.fees },
  { href: "/admin/attendance", label: "Attendance", on: FEATURES.attendance },
  { href: "/admin/accounts", label: "Teachers & Logins", on: FEATURES.teachers || FEATURES.parentPortal },
  { href: "/admin/export", label: "Export", on: true },
].filter((l) => l.on);

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requireRole("admin");
  return (
    <>
      <nav className="border-b border-indigo-100 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-1 px-4 py-2 text-sm font-semibold">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="rounded-full px-4 py-2 text-indigo-900 hover:bg-indigo-100">
              {l.label}
            </Link>
          ))}
          <form action="/auth/signout" method="post" className="ml-auto">
            <button className="rounded-full border border-indigo-300 px-4 py-2 text-indigo-900 hover:bg-indigo-900 hover:text-white">
              Sign out
            </button>
          </form>
        </div>
      </nav>
      {children}
    </>
  );
}
