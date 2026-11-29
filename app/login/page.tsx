import type { Metadata } from "next";
import LoginForm from "@/components/LoginForm";
import { FEATURES } from "@/lib/features";

export const metadata: Metadata = { title: "Login | Mushkan Residential Gyan Jyoti Public School", robots: { index: false, follow: false } };

export default function Page() {
  return (
    <>
<section className="bg-gradient-to-br from-indigo-950 to-indigo-800 text-white"><div className="reveal mx-auto max-w-6xl px-4 py-14 text-center"><div className="mb-6 text-left"><a href="/" className="group inline-flex items-center gap-2 rounded-full border border-amber-300/50 px-4 py-1.5 text-sm font-semibold text-amber-200 transition hover:bg-amber-400 hover:text-indigo-950"><span className="transition-transform group-hover:-translate-x-1">←</span>Back to Home</a></div><p className="text-xs font-semibold uppercase tracking-widest text-amber-300">Secure access</p><h1 className="mt-2 font-serif text-4xl font-bold md:text-5xl">Login</h1><p className="mx-auto mt-3 max-w-xl text-indigo-100">{FEATURES.parentPortal || FEATURES.teachers ? "For parents, teachers and the school office" : "School office login"}</p></div></section>
<section className="bg-indigo-50"><div className="reveal mx-auto max-w-md px-4 py-16"><LoginForm /></div></section>
    </>
  );
}
