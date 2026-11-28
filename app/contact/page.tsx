import type { Metadata } from "next";

export const metadata: Metadata = { title: "Contact | Mushkan Residential Gyan Jyoti Public School" };

export default function Page() {
  return (
    <>
<section className="bg-gradient-to-br from-indigo-950 to-indigo-800 text-white"><div className="reveal mx-auto max-w-6xl px-4 py-14 text-center"><div className="mb-6 text-left"><a href="/" className="group inline-flex items-center gap-2 rounded-full border border-amber-300/50 px-4 py-1.5 text-sm font-semibold text-amber-200 transition hover:bg-amber-400 hover:text-indigo-950"><span className="transition-transform group-hover:-translate-x-1">←</span>Back to Home</a></div><p className="text-xs font-semibold uppercase tracking-widest text-amber-300">We would love to hear from you</p><h1 className="mt-2 font-serif text-4xl font-bold md:text-5xl">Contact</h1><p className="mx-auto mt-3 max-w-xl text-indigo-100">Baheliya Bigha, Tekari, Gaya, Bihar</p></div></section>
<section id="contact" className="bg-white">
  <div className="reveal mx-auto max-w-4xl px-4 py-16">
    <h2 className="text-center text-3xl font-bold text-indigo-900">Contact Us</h2>
    <div className="mt-8 grid gap-5 md:grid-cols-2">
      <div className="rounded-2xl bg-indigo-50 p-6"><p className="font-semibold text-indigo-900">Mushkan Residential Gyan Jyoti Public School</p><p className="mt-3 text-sm text-slate-600">📍 Baheliya Bigha, Tekari, Gaya, Bihar</p><p className="text-sm text-slate-600">📞 <a href="tel:+919939728547" className="font-medium text-indigo-800 hover:text-amber-600">9939728547</a>, <a href="tel:+916205830359" className="font-medium text-indigo-800 hover:text-amber-600">6205830359</a></p></div>
      <div className="flex flex-col justify-center gap-3 rounded-2xl bg-indigo-50 p-6">
        <a href="tel:+919939728547" className="rounded-full bg-indigo-900 px-5 py-3 text-center font-semibold text-white hover:bg-indigo-800">📞 Call 9939728547</a>
        <a href="tel:+916205830359" className="rounded-full bg-indigo-900 px-5 py-3 text-center font-semibold text-white hover:bg-indigo-800">📞 Call 6205830359</a>
        <a href="https://wa.me/919939728547?text=Hello%2C%20I%20want%20to%20know%20about%20admission" className="rounded-full bg-green-600 px-5 py-3 text-center font-semibold text-white hover:bg-green-700">💬 Chat on WhatsApp</a>
        <a href="https://www.google.com/maps/search/?api=1&amp;query=Mushkan+Residential+Gyan+Jyoti+Public+School+Baheliya+Bigha+Tekari+Gaya+Bihar" className="rounded-full border border-indigo-700 px-5 py-3 text-center font-semibold text-indigo-800 hover:bg-indigo-100">🗺️ Open in Google Maps</a>
      </div>
    </div>
  </div>
</section>
    </>
  );
}
