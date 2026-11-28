import type { Metadata } from "next";

export const metadata: Metadata = { title: "Admission | Mushkan Residential Gyan Jyoti Public School" };

export default function Page() {
  return (
    <>
<section className="bg-gradient-to-br from-indigo-950 to-indigo-800 text-white"><div className="reveal mx-auto max-w-6xl px-4 py-14 text-center"><div className="mb-6 text-left"><a href="/" className="group inline-flex items-center gap-2 rounded-full border border-amber-300/50 px-4 py-1.5 text-sm font-semibold text-amber-200 transition hover:bg-amber-400 hover:text-indigo-950"><span className="transition-transform group-hover:-translate-x-1">←</span>Back to Home</a></div><p className="text-xs font-semibold uppercase tracking-widest text-amber-300">Registration is free</p><h1 className="mt-2 font-serif text-4xl font-bold md:text-5xl">Admission</h1><p className="mx-auto mt-3 max-w-xl text-indigo-100">Admission is going on for Nursery to Class 8</p></div></section>
<section className="bg-white"><div className="reveal mx-auto max-w-4xl px-4 py-14"><h2 className="text-center font-serif text-2xl font-bold text-indigo-900">How to apply</h2><div className="mt-8 grid gap-4 text-center sm:grid-cols-3"><div className="card-lift rounded-2xl bg-indigo-50 p-5"><p className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-indigo-900 font-bold text-amber-300">1</p><p className="mt-3 font-semibold text-indigo-900">Send the enquiry</p></div><div className="card-lift rounded-2xl bg-indigo-50 p-5"><p className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-indigo-900 font-bold text-amber-300">2</p><p className="mt-3 font-semibold text-indigo-900">Visit the school</p></div><div className="card-lift rounded-2xl bg-indigo-50 p-5"><p className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-indigo-900 font-bold text-amber-300">3</p><p className="mt-3 font-semibold text-indigo-900">Complete admission</p></div></div></div></section>
<section id="admission" className="bg-indigo-50">
  <div className="reveal mx-auto max-w-6xl px-4 py-16">
    <h2 className="text-center text-3xl font-bold text-indigo-900">Admission Enquiry</h2>
    <p className="mt-2 text-center text-slate-600">Admission is going on · Registration is free</p>
    <div className="mt-8 grid items-stretch gap-8 md:grid-cols-5">
      <div className="relative min-h-[16rem] overflow-hidden rounded-2xl shadow-lg md:col-span-2"><img src="/images/class-writing.jpg" alt="Students in pink shirts focused on their work at their desks" loading="lazy" className="absolute inset-0 h-full w-full object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-indigo-950/85 via-indigo-950/20 to-transparent"></div><div className="absolute inset-x-0 bottom-0 p-6 text-white"><p className="font-serif text-2xl font-bold">Admission is going on</p><p className="mt-1 text-sm text-indigo-100">Registration is free · Nursery to Class 8</p></div></div>
      <div className="space-y-4 rounded-2xl bg-white p-6 shadow-lg md:col-span-3">
      <input type="text" name="student_name" placeholder="Student name" className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900" />
      <input type="text" name="parent_name" placeholder="Parent / Guardian name" className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900" />
      <input type="tel" name="phone" placeholder="Phone number" className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900" />
      <select name="class" className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900"><option>Class applying for</option><option>Nursery</option><option>LKG / UKG</option><option>Class 1 – 4</option><option>Class 5 – 8</option></select>
      <div className="flex rounded-full bg-indigo-100 p-1 text-sm font-semibold">
        <label className="flex-1"><input type="radio" name="medium" value="english" className="peer sr-only" defaultChecked /><span className="block cursor-pointer rounded-full py-2 text-center text-indigo-900 transition peer-checked:bg-indigo-900 peer-checked:text-white">English Medium</span></label>
        <label className="flex-1"><input type="radio" name="medium" value="hindi" className="peer sr-only" /><span className="block cursor-pointer rounded-full py-2 text-center text-indigo-900 transition peer-checked:bg-indigo-900 peer-checked:text-white">हिंदी माध्यम</span></label>
      </div>
      <label className="flex cursor-pointer items-center justify-between rounded-lg border border-slate-300 px-4 py-3 text-slate-700"><span>I need the school bus (transport)</span><input type="checkbox" name="transport" className="peer sr-only" /><span className="relative h-6 w-11 rounded-full bg-slate-300 transition peer-checked:bg-amber-400 after:absolute after:left-0.5 after:top-0.5 after:h-5 after:w-5 after:rounded-full after:bg-white after:shadow after:transition peer-checked:after:translate-x-5"></span></label>
      <label className="flex cursor-pointer items-center justify-between rounded-lg border border-slate-300 px-4 py-3 text-slate-700"><span>I need hostel facility (boys / girls)</span><input type="checkbox" name="hostel" className="peer sr-only" /><span className="relative h-6 w-11 rounded-full bg-slate-300 transition peer-checked:bg-amber-400 after:absolute after:left-0.5 after:top-0.5 after:h-5 after:w-5 after:rounded-full after:bg-white after:shadow after:transition peer-checked:after:translate-x-5"></span></label>
      <textarea name="message" rows={3} placeholder="Message (optional)" className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900"></textarea>
      <button type="button" className="w-full btn-gold rounded-lg py-3 font-semibold text-indigo-950">Send Enquiry</button>
      <p className="text-center text-sm text-slate-600">Prefer to talk? Call <a href="tel:+919939728547" className="font-semibold text-indigo-800 hover:text-amber-600">9939728547</a> or <a href="tel:+916205830359" className="font-semibold text-indigo-800 hover:text-amber-600">6205830359</a></p>
    </div>
    </div>
  </div>
</section>
    </>
  );
}
