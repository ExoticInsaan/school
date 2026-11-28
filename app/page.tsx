export default function Page() {
  return (
    <>
<section id="home" className="relative overflow-hidden bg-gradient-to-br from-indigo-950 via-indigo-900 to-indigo-800 text-white">
  <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-amber-400/10 blur-3xl"></div>
  <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-4 py-16 md:grid-cols-2 md:py-24">
    <div className="reveal">
      <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-amber-300/40 bg-white/5 px-4 py-1.5 text-xs font-semibold tracking-wide text-amber-200"><span className="h-2 w-2 animate-pulse rounded-full bg-amber-400"></span>Admission is Going On · नामांकन फ्री</p>
      <h1 className="font-serif text-4xl font-bold leading-tight md:text-6xl">Where Learning Becomes a <span className="text-amber-300">Light</span></h1>
      <p className="mt-3 text-lg text-amber-100">Mushkan Residential · Class Nursery to 8th</p>
      <p className="mt-4 max-w-lg text-indigo-100">English &amp; Hindi medium education with experienced teachers, weekly tests and a safe, caring campus.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <a href="/school/admission" className="btn-gold rounded-full px-7 py-3 font-semibold text-indigo-950">Apply for Admission</a>
        <a href="/school" className="rounded-full border border-white/30 px-7 py-3 font-semibold transition hover:bg-white/10">Why our school</a>
      </div>
    </div>
    <div className="reveal relative mx-auto w-full max-w-md" style={{ transitionDelay: ".15s" }}>
      <div className="overflow-hidden rounded-t-[10rem] rounded-b-3xl border-4 border-amber-300/60 shadow-2xl"><img src="/images/campus.jpg" alt="Our school campus building" className="h-[26rem] w-full object-cover" /></div>
      <div className="float absolute -bottom-5 -left-4 rounded-2xl bg-white p-3 shadow-xl"><img src="/images/logo.jpg" alt="" className="h-16 w-auto" /></div>
      <div className="float2 absolute -right-3 top-10 rounded-xl bg-amber-400 px-4 py-2 text-center text-indigo-950 shadow-xl"><p className="text-xl font-extrabold">Est. 2016</p><p className="text-[10px] font-semibold uppercase">Nursery – 8th</p></div>
    </div>
  </div>
</section>
<section className="bg-white">
  <div className="reveal mx-auto grid max-w-5xl grid-cols-2 gap-4 px-4 py-10 text-center md:grid-cols-4">
    <div><p className="font-serif text-4xl font-bold text-indigo-900"><span data-count="10" data-suffix="+">10+</span></p><p className="text-sm text-slate-500">Years of trust</p></div>
    <div><p className="font-serif text-4xl font-bold text-indigo-900"><span data-count="11">11</span></p><p className="text-sm text-slate-500">Classes</p></div>
    <div><p className="font-serif text-4xl font-bold text-indigo-900"><span data-count="2">2</span></p><p className="text-sm text-slate-500">Mediums</p></div>
    <div><p className="font-serif text-4xl font-bold text-indigo-900">24×7</p><p className="text-sm text-slate-500">Tutor support</p></div>
  </div>
</section>
<section className="bg-indigo-50"><div className="reveal mx-auto max-w-6xl px-4 py-16"><h2 className="text-center font-serif text-3xl font-bold text-indigo-900">Explore Our School</h2><div className="mt-10 grid gap-5 md:grid-cols-3"><a href="/school" className="card-lift block rounded-2xl bg-white p-6 shadow-sm"><p className="text-3xl">🏫</p><h3 className="mt-3 font-serif text-xl font-bold text-indigo-900">Our School</h3><p className="mt-1 text-sm text-slate-600">Leadership, classes and everything we offer from Nursery to 8th.</p><p className="mt-3 text-sm font-semibold text-amber-600">Learn more →</p></a><a href="/school/admission" className="card-lift block rounded-2xl bg-white p-6 shadow-sm"><p className="text-3xl">📝</p><h3 className="mt-3 font-serif text-xl font-bold text-indigo-900">Admission</h3><p className="mt-1 text-sm text-slate-600">Send an enquiry online. Registration is free.</p><p className="mt-3 text-sm font-semibold text-amber-600">Learn more →</p></a><a href="/gallery" className="card-lift block rounded-2xl bg-white p-6 shadow-sm"><p className="text-3xl">📸</p><h3 className="mt-3 font-serif text-xl font-bold text-indigo-900">Gallery &amp; Activities</h3><p className="mt-1 text-sm text-slate-600">Celebrations, events and everyday school life.</p><p className="mt-3 text-sm font-semibold text-amber-600">Learn more →</p></a></div></div></section>
<section id="features" className="bg-white">
  <div className="reveal mx-auto max-w-6xl px-4 py-16">
    <h2 className="text-center text-3xl font-bold text-indigo-900">Our Features <span className="text-xl text-slate-500">(हमारी विशेषताएँ)</span></h2>
    <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      <div className="card-lift rounded-2xl bg-white p-5 shadow-sm ring-1 ring-indigo-100"><p className="text-3xl">👩‍🏫</p><h3 className="mt-2 font-semibold text-indigo-900">Experienced Teachers</h3><p className="text-sm text-slate-600">All subjects taught by experienced teachers.</p></div>
      <div className="card-lift rounded-2xl bg-white p-5 shadow-sm ring-1 ring-indigo-100"><p className="text-3xl">📝</p><h3 className="mt-2 font-semibold text-indigo-900">Weekly Test</h3><p className="text-sm text-slate-600">साप्ताहिक जाँच परीक्षा to track progress.</p></div>
      <div className="card-lift rounded-2xl bg-white p-5 shadow-sm ring-1 ring-indigo-100"><p className="text-3xl">🤝</p><h3 className="mt-2 font-semibold text-indigo-900">Special Care</h3><p className="text-sm text-slate-600">Extra attention for weaker students.</p></div>
      <div className="card-lift rounded-2xl bg-white p-5 shadow-sm ring-1 ring-indigo-100"><p className="text-3xl">💻</p><h3 className="mt-2 font-semibold text-indigo-900">Computer Classes</h3><p className="text-sm text-slate-600">Hands-on computer education.</p></div>
      <div className="card-lift rounded-2xl bg-white p-5 shadow-sm ring-1 ring-indigo-100"><p className="text-3xl">📹</p><h3 className="mt-2 font-semibold text-indigo-900">CCTV Cameras</h3><p className="text-sm text-slate-600">Campus under camera watch for safety.</p></div>
      <div className="card-lift rounded-2xl bg-white p-5 shadow-sm ring-1 ring-indigo-100"><p className="text-3xl">🕐</p><h3 className="mt-2 font-semibold text-indigo-900">24-Hour Tutor</h3><p className="text-sm text-slate-600">Tutor help available round the clock.</p></div>
      <div className="card-lift rounded-2xl bg-white p-5 shadow-sm ring-1 ring-indigo-100"><p className="text-3xl">📊</p><h3 className="mt-2 font-semibold text-indigo-900">Weekly Progress Report</h3><p className="text-sm text-slate-600">हर हफ्ते प्रगति रिपोर्ट for parents.</p></div>
      <div className="card-lift rounded-2xl bg-white p-5 shadow-sm ring-1 ring-indigo-100"><p className="text-3xl">⚽</p><h3 className="mt-2 font-semibold text-indigo-900">Play Ground</h3><p className="text-sm text-slate-600">Proper space to play and exercise.</p></div>
      <div className="card-lift rounded-2xl bg-white p-5 shadow-sm ring-1 ring-indigo-100"><p className="text-3xl">🚌</p><h3 className="mt-2 font-semibold text-indigo-900">Transport Facility</h3><p className="text-sm text-slate-600">School bus (वाहन सुविधा) available.</p></div>
    </div>
  </div>
</section>
<section className="bg-gradient-to-r from-indigo-950 to-indigo-800"><div className="reveal mx-auto flex max-w-5xl flex-col items-center justify-between gap-5 px-4 py-12 text-center md:flex-row md:text-left"><div><h2 className="font-serif text-3xl font-bold text-white">Admission is going on</h2><p className="mt-1 text-indigo-200">Registration is free · Nursery to Class 8</p></div><a href="/school/admission" className="btn-gold rounded-full px-8 py-3 font-semibold text-indigo-950">Apply Now</a></div></section>
    </>
  );
}
