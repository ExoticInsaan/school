import Link from "next/link";
import UploadStudents from "@/components/UploadStudents";
import { FEATURES } from "@/lib/features";

export default function Page() {
  return (
    <section className="bg-indigo-50">
      <div className="mx-auto max-w-3xl px-4 py-10">
        <Link href="/admin/students" className="text-sm font-semibold text-indigo-900">← Back to students</Link>
        <h1 className="mt-2 font-serif text-3xl font-bold text-indigo-950">Upload students from Excel</h1>
        {FEATURES.parentPortal && <p className="mb-6 mt-1 text-sm text-slate-600">Each new student also gets a parent login automatically.</p>}
        <UploadStudents />
      </div>
    </section>
  );
}
