"use client";

import { startTransition, useActionState, useEffect, useRef } from "react";
import type { FormState } from "@/app/admin/actions";

export const input = "w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900";

/**
 * A form that keeps what you typed if something goes wrong (React would otherwise clear every field).
 * On success it clears itself, unless resetOnSuccess is false (e.g. an edit form).
 */
export function ActionForm({
  action,
  children,
  submitLabel,
  className = "",
  resetOnSuccess = true,
}: {
  action: (prev: FormState, fd: FormData) => Promise<FormState>;
  children: React.ReactNode;
  submitLabel: string;
  className?: string;
  resetOnSuccess?: boolean;
}) {
  const [state, formAction, pending] = useActionState(action, null);
  const ref = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state?.ok && resetOnSuccess) ref.current?.reset();
  }, [state, resetOnSuccess]);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    startTransition(() => formAction(fd));
  }

  return (
    <form ref={ref} onSubmit={onSubmit} className={className}>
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
