import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Academic Calendar 2026–2027 | Mushkan Residential Gyan Jyoti Public School",
};

const months = [
  { m: "April", t: "School Reopening & New Session", items: ["Commencement of the new academic session", "Student orientation", "Introduction to classes and subjects", "Distribution of books and academic materials", "Classroom activities"] },
  { m: "May", t: "Academic Development", items: ["Regular classroom teaching", "Unit tests and class assessments", "Summer vacation (as per school notice)"] },
  { m: "June", t: "Learning & Activities", items: ["School reopening after summer vacation", "Regular academic classes", "Educational and creative activities"] },
  { m: "July", t: "Assessment & Development", items: ["Unit tests", "Homework and project activities", "Student progress monitoring"] },
  { m: "August", t: "Independence & Cultural Activities", items: ["Independence Day celebration", "Cultural programmes", "Academic activities and assessments"] },
  { m: "September", t: "Half-Yearly Preparation", items: ["Revision classes", "Half-yearly examinations", "Academic progress evaluation"] },
  { m: "October", t: "Festival & Learning Activities", items: ["Results and parent interaction (as scheduled)", "Festival celebrations", "Educational and cultural activities"] },
  { m: "November", t: "Children's Day & Academic Activities", items: ["Children's Day celebration", "Sports and recreational activities", "Classroom assessments"] },
  { m: "December", t: "Winter Activities", items: ["Annual activities", "Winter celebrations", "Revision and academic assessment"] },
  { m: "January", t: "New Year & National Celebration", items: ["New Year academic activities", "Republic Day celebration", "Revision and academic development"] },
  { m: "February", t: "Annual Examination Preparation", items: ["Revision classes", "Practical and oral assessments (where applicable)", "Final examination preparation"] },
  { m: "March", t: "Final Examinations & Results", items: ["Annual examinations", "Result preparation and declaration", "Parent-teacher interaction", "Closing of the academic session"] },
];

const activities = [
  "Unit Tests & Periodic Assessments",
  "Half-Yearly Examinations",
  "Annual Examinations",
  "Sports Activities",
  "Cultural Programmes",
  "National Festivals",
  "Parent-Teacher Meetings",
  "Environmental & Awareness Activities",
  "Prize Distribution & Annual Function",
];

export default function Page() {
  return (
    <>
      <section className="bg-gradient-to-br from-indigo-950 to-indigo-800 text-white">
        <div className="reveal mx-auto max-w-6xl px-4 py-14 text-center">
          <div className="mb-6 text-left"><a href="/" className="group inline-flex items-center gap-2 rounded-full border border-amber-300/50 px-4 py-1.5 text-sm font-semibold text-amber-200 transition hover:bg-amber-400 hover:text-indigo-950"><span className="transition-transform group-hover:-translate-x-1">←</span>Back to Home</a></div>
          <p className="text-xs font-semibold uppercase tracking-widest text-amber-300">Academic Session: 2026–2027</p>
          <h1 className="mt-2 font-serif text-4xl font-bold md:text-5xl">Academic Calendar 2026–2027</h1>
          <p className="mx-auto mt-3 max-w-2xl text-indigo-100">Our academic calendar is designed to provide a balanced schedule of academic learning, examinations, cultural celebrations, sports, and extracurricular activities. It helps students, parents, and teachers stay informed and prepared throughout the academic year.</p>
        </div>
      </section>

      <section id="calendar" className="bg-indigo-50">
        <div className="reveal mx-auto max-w-6xl px-4 py-16">
          <h2 className="text-center text-3xl font-bold text-indigo-900">Month-wise Plan</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {months.map((x) => (
              <div key={x.m} className="card-lift rounded-2xl bg-white p-5 shadow-sm ring-1 ring-indigo-100">
                <p className="inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-bold uppercase tracking-wide text-amber-900">{x.m}</p>
                <h3 className="mt-3 font-serif text-lg font-bold text-indigo-900">{x.t}</h3>
                <ul className="mt-3 space-y-1.5 text-sm text-slate-600">
                  {x.items.map((i) => (<li key={i} className="flex gap-2"><span className="text-amber-500">•</span><span>{i}</span></li>))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="activities" className="bg-white">
        <div className="reveal mx-auto max-w-4xl px-4 py-16 text-center">
          <h2 className="text-3xl font-bold text-indigo-900">Important School Activities</h2>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {activities.map((a) => (<span key={a} className="rounded-full bg-indigo-100 px-5 py-2 text-sm font-semibold text-indigo-900">{a}</span>))}
          </div>
          <div className="mt-12 rounded-2xl bg-amber-50 p-6 text-left ring-1 ring-amber-200">
            <h3 className="font-serif text-xl font-bold text-indigo-900">Parent Information</h3>
            <p className="mt-2 text-slate-600">Parents are requested to regularly check the school&apos;s notices and announcements for updates regarding examinations, holidays, events, meetings, and any changes to the academic calendar.</p>
            <p className="mt-3 text-sm font-semibold text-amber-800">Note: Dates and activities are subject to change as per school administration decisions.</p>
          </div>
        </div>
      </section>
    </>
  );
}
