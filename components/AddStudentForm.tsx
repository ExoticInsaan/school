"use client";

import { ActionForm, input } from "@/components/ActionForm";
import { addStudent } from "@/app/admin/actions";
import { FEATURES } from "@/lib/features";

export default function AddStudentForm() {
  return (
    <ActionForm action={addStudent} submitLabel="Add student" className="space-y-3">
      <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-4">
        <input name="admission_no" required placeholder="Admission no *" className={input} />
        <input name="student_name" required placeholder="Student name *" className={input} />
        <input name="class_name" required placeholder="Class * (e.g. 8 or 8-A)" className={input} />
        <input name="roll_no" placeholder="Roll no" className={input} />
        <input name="section" placeholder="Section (A)" className={input} />
        <select name="type" className={input} defaultValue="school">
          <option value="school">School only</option>
          <option value="hostel">Hostel only</option>
          <option value="both">School + Hostel</option>
        </select>
        <input name="parent_name" placeholder="Father’s name" className={input} />
        <input name="parent_phone" placeholder="Phone number" className={input} />
        {FEATURES.parentPortal && <input name="password" placeholder="Password (blank = auto)" className={input} />}
      </div>
      {FEATURES.parentPortal && <input name="sibling_of" placeholder="Second child? Enter the first child's admission no (reuses the same parent login)" className={input} />}
    </ActionForm>
  );
}
