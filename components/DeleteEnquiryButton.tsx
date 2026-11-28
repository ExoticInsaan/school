"use client";

import { useActionState } from "react";
import { deleteEnquiry } from "@/app/admin/enquiries/actions";

export default function DeleteEnquiryButton({ id, name }: { id: number; name: string }) {
  const [state, action, pending] = useActionState(deleteEnquiry, null);
  return (
    <form
      action={action}
      onSubmit={(e) => {
        if (!window.confirm(`Delete the enquiry from ${name}? This cannot be undone.`)) e.preventDefault();
      }}
    >
      <input type="hidden" name="id" value={id} />
      <button disabled={pending} className="text-xs font-semibold text-red-600 hover:underline disabled:opacity-60">
        {pending ? "Deleting…" : "Delete enquiry"}
      </button>
      {state?.message && !state.ok && <p className="mt-1 text-xs font-medium text-red-600">{state.message}</p>}
    </form>
  );
}
