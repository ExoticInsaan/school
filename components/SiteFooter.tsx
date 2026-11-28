export default function SiteFooter() {
  return (
    <>
<footer className="bg-indigo-950 text-indigo-200">
  <div className="mx-auto grid max-w-6xl gap-6 px-4 py-10 md:grid-cols-3">
    <div><p className="font-bold text-white">Gyan Jyoti Public School</p><p className="text-sm">Mushkan Residential · Estd. 2016</p></div>
    <div><p className="font-semibold text-white">Contact</p><p className="text-sm">Principal: Raushan Kumari · Director: Pramod Kumar</p><p className="text-sm">Baheliya Bigha, Tekari, Gaya, Bihar</p><p className="text-sm">Phone: add phone number here</p></div>
    <div><p className="font-semibold text-white">Quick links</p><p className="text-sm"><a href="/school" className="hover:text-amber-300">School</a> · <a href="/school/admission" className="hover:text-amber-300">Admission</a> · <a href="/gallery" className="hover:text-amber-300">Gallery</a> · <a href="/login" className="hover:text-amber-300">Login</a></p></div>
  </div>
  <p className="border-t border-slate-700 py-4 text-center text-xs">© 2026 Gyan Jyoti Public School. All rights reserved.</p>
</footer>
    </>
  );
}
