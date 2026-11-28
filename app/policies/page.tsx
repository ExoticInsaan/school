import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "School Policies | Mushkan Residential Gyan Jyoti Public School",
};

const policies = [
  { t: "Academic Policy", d: "Students are expected to attend classes regularly, participate actively in classroom activities, complete assignments on time, and maintain a sincere attitude towards learning. The school encourages curiosity, creativity, and continuous academic improvement." },
  { t: "Attendance Policy", d: "Regular attendance and punctuality are essential for academic success. Students are expected to arrive at school on time and attend all scheduled classes. Absences should be communicated by parents or guardians with a valid reason." },
  { t: "Discipline & Behaviour Policy", d: "Students are expected to behave respectfully towards teachers, staff, classmates, and all members of the school community. The school promotes honesty, kindness, self-discipline, cooperation, and responsible behaviour." },
  { t: "Uniform Policy", d: "Students must wear the prescribed school uniform neatly and properly on all school days, as well as on designated occasions. Maintaining cleanliness and a presentable appearance is encouraged." },
  { t: "Safety & Child Protection Policy", d: "The school is committed to providing a safe, supportive, and respectful environment for every student. Bullying, harassment, discrimination, and any form of inappropriate behaviour are not tolerated. Student safety and dignity remain a priority." },
  { t: "Examination Policy", d: "Students are expected to participate in all scheduled examinations and assessments. Fairness, honesty, preparation, and academic integrity must be maintained during all examinations." },
  { t: "Parent–School Communication Policy", d: "We believe that effective communication between parents and the school is essential for a child's development. Parents are encouraged to stay connected with teachers, attend meetings, review their child's progress, and cooperate with school guidelines." },
  { t: "Hostel Policy", d: "Residential students are expected to follow hostel routines, maintain cleanliness, respect hostel staff and fellow students, and observe hostel timings and rules. Leave and home visits must follow the school's approval procedures." },
  { t: "Technology & Digital Responsibility", d: "Students must use school computers, digital resources, and internet facilities responsibly and only for educational purposes, following the instructions of school authorities." },
  { t: "Cleanliness & Environmental Policy", d: "Students are encouraged to maintain cleanliness in classrooms, campus, hostel, and common areas. We promote environmental awareness, respect for nature, and responsible use of school property." },
  { t: "Respect for School Property", d: "Students must take care of school furniture, books, laboratories, sports equipment, hostel facilities, and other resources. Damaging school property is discouraged and may require appropriate corrective action." },
  { t: "Health & Well-being Policy", d: "The school encourages healthy habits, personal hygiene, emotional well-being, and a balanced lifestyle. Parents should inform the school about relevant health concerns that may affect their child's care or participation." },
];

export default function Page() {
  return (
    <>
      <section className="bg-gradient-to-br from-indigo-950 to-indigo-800 text-white">
        <div className="reveal mx-auto max-w-6xl px-4 py-14 text-center">
          <div className="mb-6 text-left"><a href="/" className="group inline-flex items-center gap-2 rounded-full border border-amber-300/50 px-4 py-1.5 text-sm font-semibold text-amber-200 transition hover:bg-amber-400 hover:text-indigo-950"><span className="transition-transform group-hover:-translate-x-1">←</span>Back to Home</a></div>
          <p className="text-xs font-semibold uppercase tracking-widest text-amber-300">Discipline · Respect · Responsibility · Safety</p>
          <h1 className="mt-2 font-serif text-4xl font-bold md:text-5xl">School Policies</h1>
          <p className="mx-auto mt-3 max-w-2xl text-indigo-100">We believe that a positive learning environment is built on discipline, respect, responsibility, safety, and mutual cooperation. Our policies are designed to support students&apos; academic growth, personal development, and well-being while maintaining a safe and nurturing school environment.</p>
        </div>
      </section>

      <section id="policies" className="bg-indigo-50">
        <div className="reveal mx-auto max-w-5xl px-4 py-16">
          <div className="grid gap-5 md:grid-cols-2">
            {policies.map((p, i) => (
              <div key={p.t} className="card-lift rounded-2xl bg-white p-6 shadow-sm ring-1 ring-indigo-100">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-900 text-sm font-bold text-amber-300">{i + 1}</span>
                  <h3 className="font-serif text-lg font-bold text-indigo-900">{p.t}</h3>
                </div>
                <p className="mt-3 text-sm text-slate-600">{p.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="reveal mx-auto max-w-3xl px-4 py-16 text-center">
          <h2 className="font-serif text-3xl font-bold text-indigo-900">Our Commitment</h2>
          <p className="mt-4 text-slate-600">We strive to create an educational community where every student feels safe, respected, supported, and motivated to learn. Through the cooperation of students, parents, teachers, and school management, we aim to build a culture of excellence.</p>
        </div>
      </section>
    </>
  );
}
