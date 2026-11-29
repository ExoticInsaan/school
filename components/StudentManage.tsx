"use client";

import { useActionState, useState } from "react";
import { ActionForm, input } from "@/components/ActionForm";
import { deleteStudent, setStudentActive, updateStudent } from "@/app/admin/students/actions";

type Student = {
  id: number; admission_no: string; full_name: string; class_name: string; section: string;
  roll_no: string; student_type: string; father_name: string; parent_phone: string;
};

export function EditStudentForm({ s }: { s: Student }) {
  return (
    <ActionForm action={updateStudent} submitLabel="Save changes" className="space-y-4" resetOnSuccess={false}>
      <input type="hidden" name="id" value={s.id} />
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="text-xs font-medium text-slate-500">Student name *
          <input name="student_name" required defaultValue={s.full_name} className={input + " mt-1"} />
        </label>
        <label className="text-xs font-medium text-slate-500">Admission no *
          <input name="admission_no" required defaultValue={s.admission_no} className={input + " mt-1"} />
        </label>
        <label className="text-xs font-medium text-slate-500">Class *
          <input name="class_name" required defaultValue={s.class_name} className={input + " mt-1"} />
        </label>
        <label className="text-xs font-medium text-slate-500">Section
          <input name="section" defaultValue={s.section} className={input + " mt-1"} />
        </label>
        <label className="text-xs font-medium text-slate-500">Roll no
          <input name="roll_no" defaultValue={s.roll_no} className={input + " mt-1"} />
        </label>
        <label className="text-xs font-medium text-slate-500">Type
          <select name="type" defaultValue={s.student_type} className={input + " mt-1"}>
            <option value="school">School only</option>
            <option value="hostel">Hostel only</option>
            <option value="both">School + Hostel</option>
          </select>
        </label>
        <label className="text-xs font-medium text-slate-500">Father’s name
          <input name="father_name" defaultValue={s.father_name} className={input + " mt-1"} />
        </label>
        <label className="text-xs font-medium text-slate-500">Phone number
          <input name="parent_phone" defaultValue={s.parent_phone} inputMode="tel" className={input + " mt-1"} />
        </label>
      </div>
    </ActionForm>
  );
}

export function StatusButton({ id, active }: { id: number; active: boolean }) {
  const [state, action, pending] = useActionState(setStudentActive, null);
  return (
    <form action={action} className="flex flex-wrap items-center gap-3">
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="active" value={active ? "false" : "true"} />
      <button disabled={pending}
        className={`rounded-lg px-5 py-2 text-sm font-semibold disabled:opacity-60 ${
          active ? "border border-indigo-300 text-indigo-900 hover:bg-indigo-900 hover:text-white" : "bg-indigo-900 text-white hover:bg-indigo-800"
        }`}>
        {pending ? "Please wait…" : active ? "Mark as left" : "Restore student"}
      </button>
      {state?.message && <span className={`text-sm font-medium ${state.ok ? "text-green-700" : "text-red-600"}`}>{state.message}</span>}
    </form>
  );
}

export function DeleteStudentForm({ id, admissionNo }: { id: number; admissionNo: string }) {
  const [state, action, pending] = useActionState(deleteStudent, null);
  const [typed, setTyped] = useState("");
  const match = typed.trim().toLowerCase() === admissionNo.trim().toLowerCase();
  return (
    <form action={action} className="space-y-3">
      <input type="hidden" name="id" value={id} />
      <p className="text-sm text-slate-700">
        This removes the student’s record for good and cannot be undone. Download the Excel export first if you need a copy.
        To confirm, type the admission number <b>{admissionNo}</b>.
      </p>
      <div className="flex flex-wrap items-center gap-3">
        <input name="confirm" value={typed} onChange={(e) => setTyped(e.target.value)} autoComplete="off"
          placeholder="Admission number" className={input + " max-w-[12rem]"} />
        <button disabled={!match || pending}
          className="rounded-lg bg-red-600 px-5 py-2 text-sm font-semibold text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-40">
          {pending ? "Deleting…" : "Delete permanently"}
        </button>
      </div>
      {state?.message && !state.ok && <p className="text-sm font-medium text-red-600">{state.message}</p>}
    </form>
  );
}
