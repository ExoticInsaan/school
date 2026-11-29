"use client";

import { startTransition, useActionState } from "react";
import { submitEnquiry, type EnquiryState } from "@/app/school/admission/actions";

const field = "w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900";

function Label({ text, required, children }: { text: string; required?: boolean; children: React.ReactNode }) {
  return (
    <label className="block text-sm font-medium text-slate-700">
      {text}{required && <span className="text-red-600"> *</span>}
      <div className="mt-1">{children}</div>
    </label>
  );
}

function Pills({ name, options, defaultValue }: { name: string; options: [string, string][]; defaultValue?: string }) {
  return (
    <div className="flex flex-wrap rounded-full bg-indigo-100 p-1 text-sm font-semibold">
      {options.map(([value, label]) => (
        <label key={value} className="flex-1">
          <input type="radio" name={name} value={value} defaultChecked={value === defaultValue} className="peer sr-only" />
          <span className="block cursor-pointer whitespace-nowrap rounded-full px-3 py-2 text-center text-indigo-900 transition peer-checked:bg-indigo-900 peer-checked:text-white">
            {label}
          </span>
        </label>
      ))}
    </div>
  );
}

function Heading({ n, title }: { n: string; title: string }) {
  return (
    <h3 className="border-b border-indigo-100 pb-2 pt-2 font-serif text-lg font-bold text-indigo-900">
      <span className="mr-2 text-amber-600">{n}</span>{title}
    </h3>
  );
}

const CLASSES = ["Nursery", "LKG", "UKG", "Class 1", "Class 2", "Class 3", "Class 4", "Class 5", "Class 6", "Class 7", "Class 8"];

export default function EnquiryForm() {
  const [state, action, pending] = useActionState<EnquiryState, FormData>(submitEnquiry, null);

  if (state?.ok) {
    return (
      <div className="py-10 text-center">
        <p className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-2xl text-green-700">✓</p>
        <h3 className="mt-4 font-serif text-2xl font-bold text-indigo-900">Thank you for your enquiry</h3>
        <p className="mt-2 text-slate-600">Our admission team will contact you soon.</p>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        // Submit without letting React clear the form, so a typo never costs the parent everything they typed.
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        startTransition(() => action(fd));
      }}
      className="space-y-4"
    >
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>Website<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <Heading n="01" title="Student information" />
      <Label text="Student's full name" required><input name="student_name" required maxLength={120} className={field} /></Label>
      <div className="grid gap-4 sm:grid-cols-2">
        <Label text="Date of birth"><input type="date" name="dob" className={field} /></Label>
        <Label text="Admission sought for class" required>
          <select name="class_sought" required defaultValue="" className={field}>
            <option value="" disabled>Select class</option>
            {CLASSES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </Label>
      </div>
      <Label text="Gender"><Pills name="gender" options={[["male", "Male"], ["female", "Female"], ["other", "Other"]]} /></Label>
      <div className="grid gap-4 sm:grid-cols-2">
        <Label text="Academic session">
          <select name="academic_session" defaultValue="2027–28" className={field}>
            <option>2026–27</option><option>2027–28</option>
          </select>
        </Label>
        <Label text="Medium"><Pills name="medium" defaultValue="english" options={[["english", "English"], ["hindi", "हिंदी"]]} /></Label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Label text="Previous school name"><input name="previous_school" maxLength={200} className={field} /></Label>
        <Label text="Last class attended"><input name="last_class" maxLength={40} className={field} /></Label>
      </div>

      <Heading n="02" title="Parent / guardian information" />
      <div className="grid gap-4 sm:grid-cols-2">
        <Label text="Father's name"><input name="father_name" maxLength={120} className={field} /></Label>
        <Label text="Mother's name"><input name="mother_name" maxLength={120} className={field} /></Label>
        <Label text="Guardian's name (if applicable)"><input name="guardian_name" maxLength={120} className={field} /></Label>
        <Label text="Relationship with student"><input name="relationship" maxLength={40} className={field} /></Label>
        <Label text="Father's occupation"><input name="father_occupation" maxLength={100} className={field} /></Label>
        <Label text="Mother's occupation"><input name="mother_occupation" maxLength={100} className={field} /></Label>
      </div>
      <p className="-mt-2 text-xs text-slate-500">Please enter at least one of father, mother or guardian.</p>

      <Heading n="03" title="Contact information" />
      <div className="grid gap-4 sm:grid-cols-2">
        <Label text="Mobile number" required><input type="tel" name="mobile" required inputMode="numeric" placeholder="10-digit number" className={field} /></Label>
        <Label text="WhatsApp number"><input type="tel" name="whatsapp" inputMode="numeric" className={field} /></Label>
        <Label text="Alternate mobile number"><input type="tel" name="alt_mobile" inputMode="numeric" className={field} /></Label>
        <Label text="Email address"><input type="email" name="email" maxLength={200} className={field} /></Label>
      </div>
      <Label text="Full address"><textarea name="address" rows={2} maxLength={500} className={field} /></Label>
      <div className="grid gap-4 sm:grid-cols-2">
        <Label text="Village / Town"><input name="village" maxLength={100} className={field} /></Label>
        <Label text="District"><input name="district" maxLength={100} className={field} /></Label>
        <Label text="State"><input name="state" maxLength={100} defaultValue="Bihar" className={field} /></Label>
        <Label text="PIN code"><input name="pin_code" inputMode="numeric" maxLength={6} className={field} /></Label>
      </div>

      <Heading n="04" title="Admission & hostel requirements" />
      <Label text="Admission type"><Pills name="admission_type" defaultValue="day" options={[["day", "Day scholar"], ["boarding", "Boarding (hostel)"]]} /></Label>
      <Label text="Hostel requirement"><Pills name="hostel_requirement" defaultValue="none" options={[["boys", "Boys' hostel"], ["girls", "Girls' hostel"], ["none", "Not required"]]} /></Label>
      <Label text="Interested in school transportation?"><Pills name="transport" options={[["yes", "Yes"], ["no", "No"]]} /></Label>

      <Heading n="05" title="Additional information" />
      <Label text="Any questions regarding admission / message / additional details">
        <textarea name="message" rows={3} maxLength={2000} className={field} />
      </Label>

      <div className="rounded-xl bg-indigo-50 p-4 text-sm text-slate-700">
        <p className="font-semibold text-indigo-900">Declaration</p>
        <p className="mt-1">
          I confirm that the information provided above is correct to the best of my knowledge. I understand that submitting this
          enquiry form does not guarantee admission to the school.
        </p>
        <label className="mt-3 flex items-center gap-2 font-medium">
          <input type="checkbox" name="agreed" className="h-4 w-4" /> I agree to the above declaration.
        </label>
      </div>

      {state?.message && <p className="text-sm font-medium text-red-600">{state.message}</p>}
      <button type="submit" disabled={pending} className="w-full btn-gold rounded-lg py-3 font-semibold text-indigo-950 disabled:opacity-60">
        {pending ? "Sending…" : "Send Enquiry"}
      </button>
    </form>
  );
}
