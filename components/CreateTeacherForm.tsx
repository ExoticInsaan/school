"use client";

import { ActionForm, input } from "@/components/ActionForm";
import { createTeacher } from "@/app/admin/actions";

export default function CreateTeacherForm({ classes }: { classes: { id: number; label: string }[] }) {
  return (
    <ActionForm action={createTeacher} submitLabel="Create teacher login" className="space-y-3">
      <div className="grid gap-3 md:grid-cols-4">
        <input name="full_name" required placeholder="Teacher name *" className={input} />
        <input name="email" type="email" required placeholder="Email *" className={input} />
        <input name="phone" placeholder="Phone" className={input} />
        <input name="password" placeholder="Password (blank = auto)" className={input} />
      </div>
      <fieldset>
        <legend className="mb-1 text-sm font-medium text-slate-700">Classes this teacher takes</legend>
        <div className="flex flex-wrap gap-3 text-sm">
          {classes.length === 0 && <span className="text-slate-500">Add students first — classes are created from them.</span>}
          {classes.map((c) => (
            <label key={c.id} className="flex items-center gap-1.5">
              <input type="checkbox" name="class_ids" value={c.id} /> {c.label}
            </label>
          ))}
        </div>
      </fieldset>
    </ActionForm>
  );
}
