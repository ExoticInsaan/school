"use client";

import { ActionForm } from "@/components/ActionForm";
import { resetPassword } from "@/app/admin/actions";

export default function ResetPasswordForm({ userId }: { userId: string }) {
  return (
    <ActionForm action={resetPassword} submitLabel="Reset" className="flex flex-wrap items-center gap-2">
      <input type="hidden" name="user_id" value={userId} />
      <input name="password" placeholder="New password (blank = auto)"
        className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs text-slate-900" />
    </ActionForm>
  );
}
