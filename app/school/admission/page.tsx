import type { Metadata } from "next";
import EnquiryForm from "@/components/EnquiryForm";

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
      <div className="relative rounded-2xl bg-white p-6 shadow-lg md:col-span-3">
      <EnquiryForm />
      <p className="mt-6 text-center text-sm text-slate-600">Prefer to talk? Call <a href="tel:+919939728547" className="font-semibold text-indigo-800 hover:text-amber-600">9939728547</a> or <a href="tel:+916205830359" className="font-semibold text-indigo-800 hover:text-amber-600">6205830359</a></p>
    </div>
    </div>
  </div>
</section>
    </>
  );
}
