"use client";

import { useActionState } from "react";
import { ActionForm, input } from "@/components/ActionForm";
import { createAdmin, removeAdmin, resetAdminPassword } from "@/app/admin/actions";

export function CreateAdminForm() {
  return (
    <ActionForm action={createAdmin} submitLabel="Add admin" className="space-y-3">
      <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
        <input name="full_name" required placeholder="Name *" className={input} />
        <input name="email" type="email" required placeholder="Email (used to sign in) *" className={input} />
        <input name="password" type="text" autoComplete="off" placeholder="Password (blank = auto, min 8)" className={input} />
      </div>
    </ActionForm>
  );
}

export function ResetAdminPasswordForm({ userId }: { userId: string }) {
  return (
    <ActionForm action={resetAdminPassword} submitLabel="Reset" className="flex flex-wrap items-center gap-2">
      <input type="hidden" name="user_id" value={userId} />
      <input name="password" autoComplete="off" placeholder="New password (blank = auto)"
        className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs text-slate-900" />
    </ActionForm>
  );
}

export function RemoveAdminButton({ userId, name }: { userId: string; name: string }) {
  const [state, action, pending] = useActionState(removeAdmin, null);
  return (
    <form
      action={action}
      onSubmit={(e) => {
        if (!window.confirm(`Remove ${name}? They will no longer be able to sign in.`)) e.preventDefault();
      }}
    >
      <input type="hidden" name="user_id" value={userId} />
      <button disabled={pending}
        className="rounded-lg border border-red-300 px-4 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-600 hover:text-white disabled:opacity-60">
        {pending ? "Removing…" : "Remove admin"}
      </button>
      {state?.message && !state.ok && <p className="mt-2 text-xs font-medium text-red-600">{state.message}</p>}
    </form>
  );
}
