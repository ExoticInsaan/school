import type { Metadata } from "next";

export const metadata: Metadata = { title: "Notices | Mushkan Residential Gyan Jyoti Public School" };

export default function Page() {
  return (
    <>
<section className="bg-gradient-to-br from-indigo-950 to-indigo-800 text-white"><div className="reveal mx-auto max-w-6xl px-4 py-14 text-center"><div className="mb-6 text-left"><a href="/" className="group inline-flex items-center gap-2 rounded-full border border-amber-300/50 px-4 py-1.5 text-sm font-semibold text-amber-200 transition hover:bg-amber-400 hover:text-indigo-950"><span className="transition-transform group-hover:-translate-x-1">←</span>Back to Home</a></div><p className="text-xs font-semibold uppercase tracking-widest text-amber-300">Stay updated</p><h1 className="mt-2 font-serif text-4xl font-bold md:text-5xl">Notices</h1><p className="mx-auto mt-3 max-w-xl text-indigo-100">Circulars, holidays and announcements</p></div></section>
<section id="notices" className="bg-indigo-50">
  <div className="reveal mx-auto max-w-3xl px-4 py-16">
    <h2 className="text-center text-3xl font-bold text-indigo-900">Latest Notices</h2>
    <ul className="mt-8 space-y-3">
      <li className="flex gap-4 rounded-xl bg-white p-4 shadow-sm"><span className="rounded-lg bg-amber-100 px-3 py-2 text-center text-xs font-bold text-amber-900">NEW</span><div><p className="font-semibold text-indigo-900">Admission is going on for Nursery to Class 8</p><p className="text-sm text-slate-600">Registration is free. Visit the school or send an enquiry.</p></div></li>
      <li className="flex gap-4 rounded-xl bg-white p-4 shadow-sm"><span className="rounded-lg bg-indigo-100 px-3 py-2 text-center text-xs font-bold text-indigo-900">INFO</span><div><p className="font-semibold text-indigo-900">Weekly test every week</p><p className="text-sm text-slate-600">Progress reports are shared with parents weekly.</p></div></li>
      <li className="flex gap-4 rounded-xl bg-white p-4 shadow-sm"><span className="rounded-lg bg-indigo-100 px-3 py-2 text-center text-xs font-bold text-indigo-900">INFO</span><div><p className="font-semibold text-indigo-900">Academic Calendar 2026–2027</p><p className="text-sm text-slate-600">View the month-wise plan of classes, examinations and events. <a href="/calendar" className="font-semibold text-amber-600 hover:underline">Open calendar →</a></p></div></li>
      <li className="flex gap-4 rounded-xl bg-white p-4 shadow-sm"><span className="rounded-lg bg-indigo-100 px-3 py-2 text-center text-xs font-bold text-indigo-900">INFO</span><div><p className="font-semibold text-indigo-900">Parents, please check notices regularly</p><p className="text-sm text-slate-600">Updates on examinations, holidays, events and meetings are shared here. Dates and activities are subject to change as per school administration decisions.</p></div></li>
    </ul>
  </div>
</section>
    </>
  );
}
