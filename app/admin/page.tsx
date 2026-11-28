import Link from "next/link";
import { requireRole } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { FEATURES } from "@/lib/features";

export default async function Page() {
  const { profile } = await requireRole("admin");
  const supabase = await createClient();
  const count = async (table: string, filter?: [string, string]) => {
    let q = supabase.from(table).select("*", { count: "exact", head: true });
    if (filter) q = q.eq(filter[0], filter[1]);
    const { count } = await q;
    return count ?? 0;
  };
  const [students, teachers, parents, enquiries] = await Promise.all([
    count("students", ["active", "true"]),
    FEATURES.teachers ? count("profiles", ["role", "teacher"]) : 0,
    FEATURES.parentPortal ? count("profiles", ["role", "parent"]) : 0,
    count("enquiries", ["status", "new"]),
  ]);
  const cards = [
    { label: "Students", value: students, href: "/admin/students" },
    ...(FEATURES.parentPortal ? [{ label: "Parents", value: parents, href: "/admin/accounts" }] : []),
    ...(FEATURES.teachers ? [{ label: "Teachers", value: teachers, href: "/admin/accounts" }] : []),
    { label: "New admission enquiries", value: enquiries, href: "/admin/enquiries?status=new" },
  ];
  return (
    <section className="bg-indigo-50">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <p className="text-xs font-semibold uppercase tracking-widest text-amber-600">Admin dashboard</p>
        <h1 className="font-serif text-3xl font-bold text-indigo-950">Welcome, {profile.full_name}</h1>
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
          {cards.map((c) => (
            <Link key={c.label} href={c.href} className="rounded-2xl bg-white p-5 shadow ring-1 ring-indigo-100 hover:ring-amber-400">
              <p className="text-3xl font-bold text-indigo-900">{c.value}</p>
              <p className="mt-1 text-sm text-slate-600">{c.label}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
