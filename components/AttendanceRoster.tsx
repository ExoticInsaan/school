"use client";

import { useState } from "react";
import { ActionForm } from "@/components/ActionForm";
import type { FormState } from "@/app/admin/actions";

type Person = { id: string; name: string; sub?: string };
const OPTIONS = [
  { v: "present", label: "P", full: "Present", on: "bg-green-600 text-white" },
  { v: "absent", label: "A", full: "Absent", on: "bg-red-600 text-white" },
  { v: "late", label: "L", full: "Late", on: "bg-amber-500 text-white" },
  { v: "leave", label: "Lv", full: "Leave", on: "bg-sky-600 text-white" },
];

export default function AttendanceRoster({
  action, people, initial, prefix, hidden, submitLabel,
}: {
  action: (prev: FormState, fd: FormData) => Promise<FormState>;
  people: Person[];
  initial: Record<string, string>;
  prefix: "s_" | "t_";
  hidden: Record<string, string>;
  submitLabel: string;
}) {
  const [marks, setMarks] = useState<Record<string, string>>(
    () => Object.fromEntries(people.map((p) => [p.id, initial[p.id] ?? "present"]))
  );
  const counts = OPTIONS.map((o) => ({ ...o, n: people.filter((p) => marks[p.id] === o.v).length }));

  return (
    <ActionForm action={action} submitLabel={submitLabel} className="space-y-4">
      {Object.entries(hidden).map(([k, v]) => <input key={k} type="hidden" name={k} value={v} />)}
      {people.map((p) => <input key={p.id} type="hidden" name={prefix + p.id} value={marks[p.id]} />)}

      <div className="flex flex-wrap items-center gap-3 text-sm">
        <button type="button" onClick={() => setMarks(Object.fromEntries(people.map((p) => [p.id, "present"])))}
          className="rounded-full border border-indigo-300 px-4 py-1.5 font-semibold text-indigo-900 hover:bg-indigo-900 hover:text-white">
          Mark all present
        </button>
        {counts.map((c) => <span key={c.v} className="text-slate-600">{c.full}: <b>{c.n}</b></span>)}
      </div>

      <ul className="divide-y divide-slate-100 rounded-xl border border-slate-200">
        {people.map((p, i) => (
          <li key={p.id} className="flex flex-wrap items-center justify-between gap-2 px-3 py-2">
            <span className="text-sm">
              <span className="mr-2 text-slate-400">{i + 1}.</span>
              <span className="font-medium text-slate-900">{p.name}</span>
              {p.sub && <span className="ml-2 text-xs text-slate-500">{p.sub}</span>}
            </span>
            <span className="flex gap-1">
              {OPTIONS.map((o) => (
                <button key={o.v} type="button" title={o.full} aria-label={`${o.full} — ${p.name}`}
                  onClick={() => setMarks((m) => ({ ...m, [p.id]: o.v }))}
                  className={`h-9 w-10 rounded-lg text-sm font-bold ${marks[p.id] === o.v ? o.on : "bg-slate-100 text-slate-600"}`}>
                  {o.label}
                </button>
              ))}
            </span>
          </li>
        ))}
      </ul>
    </ActionForm>
  );
}
