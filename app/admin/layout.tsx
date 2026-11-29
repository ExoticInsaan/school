import type { Metadata } from "next";
import AdminNav from "@/components/AdminNav";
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
  { href: "/admin/admins", label: "Admins", on: true },
].filter((l) => l.on);

export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false } };

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requireRole("admin");
  return (
    <>
      <AdminNav links={links.map(({ href, label }) => ({ href, label }))} />
      {children}
    </>
  );
}
