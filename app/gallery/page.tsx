import type { Metadata } from "next";

export const metadata: Metadata = { title: "Gallery | Mushkan Residential Gyan Jyoti Public School" };

export default function Page() {
  return (
    <>
<section className="bg-gradient-to-br from-indigo-950 to-indigo-800 text-white"><div className="reveal mx-auto max-w-6xl px-4 py-14 text-center"><div className="mb-6 text-left"><a href="/" className="group inline-flex items-center gap-2 rounded-full border border-amber-300/50 px-4 py-1.5 text-sm font-semibold text-amber-200 transition hover:bg-amber-400 hover:text-indigo-950"><span className="transition-transform group-hover:-translate-x-1">←</span>Back to Home</a></div><p className="text-xs font-semibold uppercase tracking-widest text-amber-300">Moments</p><h1 className="mt-2 font-serif text-4xl font-bold md:text-5xl">Gallery</h1><p className="mx-auto mt-3 max-w-xl text-indigo-100">Celebrations, events and everyday school life</p></div></section>
<section id="gallery" className="bg-white">
  <div className="reveal mx-auto max-w-6xl px-4 py-16">
    <h2 className="text-center text-3xl font-bold text-indigo-900">Gallery &amp; Activities</h2>
    <p className="mt-2 text-center text-slate-600">Moments from our school family</p>
    <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      <figure className="card-lift overflow-hidden rounded-2xl bg-indigo-50 shadow-sm"><img src="/images/activity-3.jpg" alt="Students waving the Tricolour flag" className="h-64 w-full object-cover" /><figcaption className="p-3 text-center text-sm font-medium text-indigo-900">Tricolour flag celebration</figcaption></figure>
      <figure className="card-lift overflow-hidden rounded-2xl bg-indigo-50 shadow-sm"><img src="/images/activity-2.jpg" alt="Children with rainbows and umbrellas at the Happy Monsoon event" className="h-64 w-full object-cover" /><figcaption className="p-3 text-center text-sm font-medium text-indigo-900">Happy Monsoon celebration</figcaption></figure>
      <figure className="card-lift overflow-hidden rounded-2xl bg-indigo-50 shadow-sm"><img src="/images/activity-1.jpg" alt="Students sitting in a circle for an open-air activity" className="h-64 w-full object-cover" /><figcaption className="p-3 text-center text-sm font-medium text-indigo-900">Open-air activity session</figcaption></figure>
      <figure className="card-lift overflow-hidden rounded-2xl bg-indigo-50 shadow-sm"><img src="/images/gallery-1.jpg" alt="Teachers and students together on the school lawn" className="h-64 w-full object-cover" /><figcaption className="p-3 text-center text-sm font-medium text-indigo-900">Teachers and students together</figcaption></figure>
      <figure className="card-lift overflow-hidden rounded-2xl bg-indigo-50 shadow-sm"><img src="/images/gallery-2.jpg" alt="Group photo of our students" className="h-64 w-full object-cover" /><figcaption className="p-3 text-center text-sm font-medium text-indigo-900">Our students</figcaption></figure>
    </div>
    <p className="mt-4 text-center text-xs text-slate-500">More photos coming soon.</p>
  </div>
</section>
    </>
  );
}
