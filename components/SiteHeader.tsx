export default function SiteHeader() {
  return (
    <>
<header className="sticky top-0 z-30 border-b border-indigo-100 bg-white/90 backdrop-blur">
  <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5">
    <a href="/" className="flex items-center gap-3"><img src="/images/logo.jpg" alt="Mushkan Residential Gyan Jyoti Public School logo" className="h-12 w-auto" /><span className="hidden leading-tight sm:block"><span className="block font-serif text-base font-bold text-indigo-900">Gyan Jyoti Public School</span><span className="block text-xs text-slate-500">Mushkan Residential · Estd. 2016</span></span></a>
    <nav className="hidden items-center gap-6 text-sm font-medium text-slate-700 lg:flex"><a href="/" className="hover:text-amber-600">Home</a><a href="/school" className="hover:text-amber-600">School</a><a href="/school/admission" className="hover:text-amber-600">Admission</a><a href="/calendar" className="hover:text-amber-600">Calendar</a><a href="/gallery" className="hover:text-amber-600">Gallery</a><a href="/notices" className="hover:text-amber-600">Notices</a><a href="/contact" className="hover:text-amber-600">Contact</a></nav>
    <div className="flex items-center gap-2">
      <button id="lang" type="button" role="switch" aria-checked="false" aria-label="Switch language English / Hindi" className="relative flex h-9 w-[76px] items-center rounded-full bg-indigo-100 p-1 text-xs font-bold ring-1 ring-indigo-200"><span className="knob absolute left-1 h-7 w-9 rounded-full bg-indigo-900 transition-transform duration-300"></span><span id="l-en" className="relative z-10 w-9 text-center" style={{ color: "#fff" }}>EN</span><span id="l-hi" className="relative z-10 w-9 text-center" style={{ color: "#1B3763" }}>हिं</span></button>
      <a href="/login" className="btn-gold rounded-full px-5 py-2 text-sm font-semibold text-indigo-950">Login</a>
      <button id="menuBtn" type="button" aria-label="Menu" aria-expanded="false" className="rounded-lg p-2 text-indigo-900 lg:hidden"><span className="block h-0.5 w-6 bg-current"></span><span className="mt-1.5 block h-0.5 w-6 bg-current"></span><span className="mt-1.5 block h-0.5 w-6 bg-current"></span></button>
    </div>
  </div>
  <div id="mobileNav" className="hidden space-y-3 border-t border-indigo-100 bg-white px-4 py-3 text-sm font-medium text-indigo-900 lg:hidden"><a className="block" href="/">Home</a><a className="block" href="/school">School</a><a className="block" href="/school/admission">Admission</a><a className="block" href="/calendar">Calendar</a><a className="block" href="/gallery">Gallery</a><a className="block" href="/notices">Notices</a><a className="block" href="/contact">Contact</a></div>
</header>
    </>
  );
}
