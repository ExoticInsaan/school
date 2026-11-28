export default function Home() {
  return (
    <>
<header className="sticky top-0 z-30 border-b border-indigo-100 bg-white/90 backdrop-blur">
  <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5">
    <a href="#home" className="flex items-center gap-3"><img src="/images/logo.jpg" alt="Gyan Jyoti Public School logo" className="h-12 w-auto" /><span className="hidden leading-tight sm:block"><span className="block font-serif text-base font-bold text-indigo-900">Gyan Jyoti Public School</span><span className="block text-xs text-slate-500">Mushkan Residential · Estd. 2016</span></span></a>
    <nav className="hidden items-center gap-6 text-sm font-medium text-slate-700 lg:flex">
      <a href="#about" className="hover:text-amber-600">About</a><a href="#features" className="hover:text-amber-600">Features</a><a href="#classes" className="hover:text-amber-600">Classes</a><a href="#gallery" className="hover:text-amber-600">Gallery</a><a href="#notices" className="hover:text-amber-600">Notices</a><a href="#contact" className="hover:text-amber-600">Contact</a>
    </nav>
    <div className="flex items-center gap-2">
      <button id="lang" type="button" role="switch" aria-checked="false" aria-label="Switch language English / Hindi" className="relative flex h-9 w-[76px] items-center rounded-full bg-indigo-100 p-1 text-xs font-bold ring-1 ring-indigo-200"><span className="knob absolute left-1 h-7 w-9 rounded-full bg-indigo-900 transition-transform duration-300"></span><span id="l-en" className="relative z-10 w-9 text-center" style={{ color: "#fff" }}>EN</span><span id="l-hi" className="relative z-10 w-9 text-center" style={{ color: "#1B3763" }}>हिं</span></button>
      <a href="#login" className="btn-gold rounded-full px-5 py-2 text-sm font-semibold text-indigo-950">Login</a>
      <button id="menuBtn" type="button" aria-label="Menu" aria-expanded="false" className="rounded-lg p-2 text-indigo-900 lg:hidden"><span className="block h-0.5 w-6 bg-current"></span><span className="mt-1.5 block h-0.5 w-6 bg-current"></span><span className="mt-1.5 block h-0.5 w-6 bg-current"></span></button>
    </div>
  </div>
  <div id="mobileNav" className="hidden space-y-3 border-t border-indigo-100 bg-white px-4 py-3 text-sm font-medium text-indigo-900 lg:hidden"><a className="block" href="#about">About</a><a className="block" href="#features">Features</a><a className="block" href="#classes">Classes</a><a className="block" href="#gallery">Gallery</a><a className="block" href="#notices">Notices</a><a className="block" href="#contact">Contact</a></div>
</header>

<section id="home" className="relative overflow-hidden bg-gradient-to-br from-indigo-950 via-indigo-900 to-indigo-800 text-white">
  <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-amber-400/10 blur-3xl"></div>
  <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-4 py-16 md:grid-cols-2 md:py-24">
    <div className="reveal">
      <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-amber-300/40 bg-white/5 px-4 py-1.5 text-xs font-semibold tracking-wide text-amber-200"><span className="h-2 w-2 animate-pulse rounded-full bg-amber-400"></span>Admission is Going On · नामांकन फ्री</p>
      <h1 className="font-serif text-4xl font-bold leading-tight md:text-6xl">Where Learning Becomes a <span className="text-amber-300">Light</span></h1>
      <p className="mt-3 text-lg text-amber-100">Mushkan Residential · Class Nursery to 8th</p>
      <p className="mt-4 max-w-lg text-indigo-100">English &amp; Hindi medium education with experienced teachers, weekly tests and a safe, caring campus.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <a href="#admission" className="btn-gold rounded-full px-7 py-3 font-semibold text-indigo-950">Apply for Admission</a>
        <a href="#features" className="rounded-full border border-white/30 px-7 py-3 font-semibold transition hover:bg-white/10">Why our school</a>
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

<section id="about" className="bg-white">
  <div className="reveal mx-auto max-w-4xl px-4 py-16 text-center">
    <h2 className="text-3xl font-bold text-indigo-900">About Our School</h2>
    <p className="mt-4 text-slate-600">Since 2016, Mushkan Residential Gyan Jyoti Public School has been helping children grow in knowledge and character. We teach from Nursery to Class 8 in both English and Hindi medium, with special attention to every child, including those who need extra support.</p>
  </div>
</section>

<section id="leadership" className="bg-white">
  <div className="reveal mx-auto max-w-4xl px-4 py-16">
    <h2 className="text-center text-3xl font-bold text-indigo-900">Our Leadership</h2>
    <div className="mt-10 grid gap-6 sm:grid-cols-2">
      <div className="rounded-2xl bg-white p-6 text-center shadow-sm"><img src="/images/principal.jpg" alt="Raushan Kumari" className="mx-auto h-40 w-40 rounded-full border-4 border-amber-300 object-cover" /><h3 className="mt-4 text-xl font-bold text-indigo-900">Raushan Kumari</h3><p className="font-semibold text-amber-600">Principal</p><p className="text-sm text-slate-500">प्रधानाचार्या</p></div>
      <div className="rounded-2xl bg-white p-6 text-center shadow-sm"><img src="/images/director.jpg" alt="Pramod Kumar" className="mx-auto h-40 w-40 rounded-full border-4 border-amber-300 object-cover" /><h3 className="mt-4 text-xl font-bold text-indigo-900">Pramod Kumar</h3><p className="font-semibold text-amber-600">Director</p><p className="text-sm text-slate-500">निदेशक</p></div>
    </div>
  </div>
</section>

<section id="features" className="bg-indigo-50">
  <div className="reveal mx-auto max-w-6xl px-4 py-16">
    <h2 className="text-center text-3xl font-bold text-indigo-900">Our Features <span className="text-xl text-slate-500">(हमारी विशेषताएँ)</span></h2>
    <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      <div className="card-lift rounded-2xl bg-white p-5 shadow-sm"><p className="text-3xl">👩‍🏫</p><h3 className="mt-2 font-semibold text-indigo-900">Experienced Teachers</h3><p className="text-sm text-slate-600">All subjects taught by experienced teachers.</p></div>
      <div className="card-lift rounded-2xl bg-white p-5 shadow-sm"><p className="text-3xl">📝</p><h3 className="mt-2 font-semibold text-indigo-900">Weekly Test</h3><p className="text-sm text-slate-600">साप्ताहिक जाँच परीक्षा to track progress.</p></div>
      <div className="card-lift rounded-2xl bg-white p-5 shadow-sm"><p className="text-3xl">🤝</p><h3 className="mt-2 font-semibold text-indigo-900">Special Care</h3><p className="text-sm text-slate-600">Extra attention for weaker students.</p></div>
      <div className="card-lift rounded-2xl bg-white p-5 shadow-sm"><p className="text-3xl">💻</p><h3 className="mt-2 font-semibold text-indigo-900">Computer Classes</h3><p className="text-sm text-slate-600">Hands-on computer education.</p></div>
      <div className="card-lift rounded-2xl bg-white p-5 shadow-sm"><p className="text-3xl">📹</p><h3 className="mt-2 font-semibold text-indigo-900">CCTV Cameras</h3><p className="text-sm text-slate-600">Campus under camera watch for safety.</p></div>
      <div className="card-lift rounded-2xl bg-white p-5 shadow-sm"><p className="text-3xl">🕐</p><h3 className="mt-2 font-semibold text-indigo-900">24-Hour Tutor</h3><p className="text-sm text-slate-600">Tutor help available round the clock.</p></div>
      <div className="card-lift rounded-2xl bg-white p-5 shadow-sm"><p className="text-3xl">📊</p><h3 className="mt-2 font-semibold text-indigo-900">Weekly Progress Report</h3><p className="text-sm text-slate-600">हर हफ्ते प्रगति रिपोर्ट for parents.</p></div>
      <div className="card-lift rounded-2xl bg-white p-5 shadow-sm"><p className="text-3xl">⚽</p><h3 className="mt-2 font-semibold text-indigo-900">Play Ground</h3><p className="text-sm text-slate-600">Proper space to play and exercise.</p></div>
      <div className="card-lift rounded-2xl bg-white p-5 shadow-sm"><p className="text-3xl">🚌</p><h3 className="mt-2 font-semibold text-indigo-900">Transport Facility</h3><p className="text-sm text-slate-600">School bus (वाहन सुविधा) available.</p></div>
    </div>
  </div>
</section>

<section id="classes" className="bg-white">
  <div className="reveal mx-auto max-w-4xl px-4 py-16 text-center">
    <h2 className="text-3xl font-bold text-indigo-900">Classes Offered</h2>
    <p className="mt-2 text-slate-600">Nursery to 8th · English &amp; Hindi medium</p>
    <div className="mt-8 flex flex-wrap justify-center gap-3">
      <span className="rounded-full bg-amber-100 px-5 py-2 font-semibold text-amber-900">Nursery</span>
      <span className="rounded-full bg-amber-100 px-5 py-2 font-semibold text-amber-900">LKG</span>
      <span className="rounded-full bg-amber-100 px-5 py-2 font-semibold text-amber-900">UKG</span>
      <span className="rounded-full bg-indigo-100 px-5 py-2 font-semibold text-indigo-900">Class 1</span>
      <span className="rounded-full bg-indigo-100 px-5 py-2 font-semibold text-indigo-900">Class 2</span>
      <span className="rounded-full bg-indigo-100 px-5 py-2 font-semibold text-indigo-900">Class 3</span>
      <span className="rounded-full bg-indigo-100 px-5 py-2 font-semibold text-indigo-900">Class 4</span>
      <span className="rounded-full bg-indigo-100 px-5 py-2 font-semibold text-indigo-900">Class 5</span>
      <span className="rounded-full bg-indigo-100 px-5 py-2 font-semibold text-indigo-900">Class 6</span>
      <span className="rounded-full bg-indigo-100 px-5 py-2 font-semibold text-indigo-900">Class 7</span>
      <span className="rounded-full bg-indigo-100 px-5 py-2 font-semibold text-indigo-900">Class 8</span>
    </div>
  </div>
</section>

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

<section id="notices" className="bg-indigo-50">
  <div className="reveal mx-auto max-w-3xl px-4 py-16">
    <h2 className="text-center text-3xl font-bold text-indigo-900">Latest Notices</h2>
    <ul className="mt-8 space-y-3">
      <li className="flex gap-4 rounded-xl bg-white p-4 shadow-sm"><span className="rounded-lg bg-amber-100 px-3 py-2 text-center text-xs font-bold text-amber-900">NEW</span><div><p className="font-semibold text-indigo-900">Admission is going on for Nursery to Class 8</p><p className="text-sm text-slate-600">Registration is free. Visit the school or send an enquiry.</p></div></li>
      <li className="flex gap-4 rounded-xl bg-white p-4 shadow-sm"><span className="rounded-lg bg-indigo-100 px-3 py-2 text-center text-xs font-bold text-indigo-900">INFO</span><div><p className="font-semibold text-indigo-900">Weekly test every week</p><p className="text-sm text-slate-600">Progress reports are shared with parents weekly.</p></div></li>
      <li className="flex gap-4 rounded-xl bg-white p-4 shadow-sm"><span className="rounded-lg bg-indigo-100 px-3 py-2 text-center text-xs font-bold text-indigo-900">INFO</span><div><p className="font-semibold text-indigo-900">Sample notice (edit in admin panel later)</p><p className="text-sm text-slate-600">Holiday notices and circulars will appear here.</p></div></li>
    </ul>
  </div>
</section>

<section id="admission" className="bg-indigo-900">
  <div className="reveal mx-auto max-w-2xl px-4 py-16">
    <h2 className="text-center text-3xl font-bold text-white">Admission Enquiry</h2>
    <p className="mt-2 text-center text-indigo-200">Admission is going on · Registration is free</p>
    <div className="mt-8 space-y-4 rounded-2xl bg-white p-6 shadow-lg">
      <input type="text" placeholder="Parent / Guardian name" className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900" />
      <input type="tel" placeholder="Phone number" className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900" />
      <select className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900"><option>Class applying for</option><option>Nursery</option><option>LKG / UKG</option><option>Class 1 – 4</option><option>Class 5 – 8</option></select>
      <div className="flex rounded-full bg-indigo-100 p-1 text-sm font-semibold">
        <label className="flex-1"><input type="radio" name="medium" className="peer sr-only" defaultChecked /><span className="block cursor-pointer rounded-full py-2 text-center text-indigo-900 transition peer-checked:bg-indigo-900 peer-checked:text-white">English Medium</span></label>
        <label className="flex-1"><input type="radio" name="medium" className="peer sr-only" /><span className="block cursor-pointer rounded-full py-2 text-center text-indigo-900 transition peer-checked:bg-indigo-900 peer-checked:text-white">हिंदी माध्यम</span></label>
      </div>
      <label className="flex cursor-pointer items-center justify-between rounded-lg border border-slate-300 px-4 py-3 text-slate-700"><span>I need the school bus (transport)</span><input type="checkbox" className="peer sr-only" /><span className="relative h-6 w-11 rounded-full bg-slate-300 transition peer-checked:bg-amber-400 after:absolute after:left-0.5 after:top-0.5 after:h-5 after:w-5 after:rounded-full after:bg-white after:shadow after:transition peer-checked:after:translate-x-5"></span></label>
      <textarea rows={3} placeholder="Message (optional)" className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900"></textarea>
      <button type="button" className="w-full btn-gold rounded-lg py-3 font-semibold text-indigo-950">Send Enquiry</button>
      <p className="text-center text-xs text-slate-500">Form saving will be connected to the database in a later step.</p>
    </div>
  </div>
</section>

<section id="contact" className="bg-white">
  <div className="reveal mx-auto max-w-4xl px-4 py-16">
    <h2 className="text-center text-3xl font-bold text-indigo-900">Contact Us</h2>
    <div className="mt-8 grid gap-5 md:grid-cols-2">
      <div className="rounded-2xl bg-indigo-50 p-6"><p className="font-semibold text-indigo-900">Gyan Jyoti Public School</p><p className="mt-1 text-sm text-slate-600">Mushkan Residential</p><p className="mt-3 text-sm text-slate-600">📍 Baheliya Bigha, Tekari, Gaya, Bihar</p><p className="text-sm text-slate-600">📞 Phone: add phone number here</p></div>
      <div className="flex flex-col justify-center gap-3 rounded-2xl bg-indigo-50 p-6">
        <a href="https://wa.me/910000000000?text=Hello%2C%20I%20want%20to%20know%20about%20admission" className="rounded-full bg-green-600 px-5 py-3 text-center font-semibold text-white hover:bg-green-700">💬 Chat on WhatsApp</a>
        <a href="https://www.google.com/maps/search/?api=1&amp;query=Gyan+Jyoti+Public+School+Baheliya+Bigha+Tekari+Gaya+Bihar" className="rounded-full border border-indigo-700 px-5 py-3 text-center font-semibold text-indigo-800 hover:bg-indigo-100">🗺️ Open in Google Maps</a>
      </div>
    </div>
  </div>
</section>

<footer className="bg-indigo-950 text-indigo-200">
  <div className="mx-auto grid max-w-6xl gap-6 px-4 py-10 md:grid-cols-3">
    <div><p className="font-bold text-white">Gyan Jyoti Public School</p><p className="text-sm">Mushkan Residential · Estd. 2016</p></div>
    <div><p className="font-semibold text-white">Contact</p><p className="text-sm">Principal: Raushan Kumari · Director: Pramod Kumar</p><p className="text-sm">Baheliya Bigha, Tekari, Gaya, Bihar</p><p className="text-sm">Phone: add phone number here</p></div>
    <div><p className="font-semibold text-white">Quick links</p><p className="text-sm"><a href="#features" className="hover:text-amber-300">Features</a> · <a href="#classes" className="hover:text-amber-300">Classes</a> · <a href="#admission" className="hover:text-amber-300">Admission</a></p></div>
  </div>
  <p className="border-t border-slate-700 py-4 text-center text-xs">© 2026 Gyan Jyoti Public School. All rights reserved.</p>
</footer>

    </>
  );
}
