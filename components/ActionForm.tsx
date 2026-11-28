"use client";

import { useActionState } from "react";
import type { FormState } from "@/app/admin/actions";

export const input = "w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900";

export function ActionForm({
  action,
  children,
  submitLabel,
  className = "",
}: {
  action: (prev: FormState, fd: FormData) => Promise<FormState>;
  children: React.ReactNode;
  submitLabel: string;
  className?: string;
}) {
  const [state, formAction, pending] = useActionState(action, null);
  return (
    <form action={formAction} className={className}>
      {children}
      <button disabled={pending} className="btn-gold rounded-lg px-5 py-2 text-sm font-semibold text-indigo-950 disabled:opacity-60">
        {pending ? "Please wait…" : submitLabel}
      </button>
      {state?.message && (
        <p className={`mt-3 text-sm font-medium ${state.ok ? "text-green-700" : "text-red-600"}`}>
          {state.message}{" "}
          {state.password && (
            <code className="rounded bg-amber-100 px-2 py-0.5 text-base text-indigo-950">{state.password}</code>
          )}
        </p>
      )}
    </form>
  );
}
