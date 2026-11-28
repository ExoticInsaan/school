"use client";

import { ActionForm } from "@/components/ActionForm";
import { updateEnquiry } from "@/app/admin/enquiries/actions";

export default function EnquiryStatusForm({ id, status, note }: { id: number; status: string; note: string }) {
  return (
    <ActionForm action={updateEnquiry} submitLabel="Save" className="flex flex-wrap items-center gap-2">
      <input type="hidden" name="id" value={id} />
      <select name="status" defaultValue={status} className="rounded-lg border border-slate-300 px-3 py-2 text-sm">
        <option value="new">New</option>
        <option value="contacted">Contacted</option>
        <option value="visited">Visited school</option>
        <option value="admitted">Admitted</option>
        <option value="closed">Closed</option>
      </select>
      <input name="admin_note" defaultValue={note} placeholder="Note (optional)"
        className="min-w-[12rem] flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900" />
    </ActionForm>
  );
}
