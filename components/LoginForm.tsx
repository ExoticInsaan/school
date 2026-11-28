"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

// Parents sign in with the admission number. Supabase Auth needs an email, so the
// admission number is turned into a fixed internal address (the admin creates
// parent accounts with the same rule).
export function admissionToEmail(admissionNo: string) {
  const slug = admissionNo.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return `${slug}@parents.example.com`;
}

type Tab = "parent" | "teacher" | "admin";

export default function LoginForm() {
  const [tab, setTab] = useState<Tab>("parent");
  const [id, setId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function signIn(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setBusy(true);
    const value = id.trim();
    const email = value.includes("@") ? value : admissionToEmail(value);
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      setError("Wrong ID or password. Please try again.");
      setBusy(false);
      return;
    }
    window.location.href = "/portal";
  }

  const tabs: { key: Tab; label: string }[] = [
    { key: "parent", label: "Parent" },
    { key: "teacher", label: "Teacher" },
    { key: "admin", label: "Admin" },
  ];

  return (
    <div className="rounded-2xl bg-white p-6 shadow-lg ring-1 ring-indigo-100">
      <div className="flex rounded-full bg-indigo-100 p-1 text-sm font-semibold">
        {tabs.map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setTab(t.key)}
            className={`flex-1 rounded-full py-2 text-center transition ${
              tab === t.key ? "bg-indigo-900 text-white" : "text-indigo-900"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <form onSubmit={signIn} className="mt-5 space-y-4">
        <input
          type="text"
          required
          value={id}
          onChange={(e) => setId(e.target.value)}
          autoComplete="username"
          placeholder={tab === "parent" ? "Child's admission number" : "Email"}
          className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900"
        />
        <input
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="current-password"
          placeholder="Password"
          className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900"
        />
        {error && <p className="text-sm font-medium text-red-600">{error}</p>}
        <button
          type="submit"
          disabled={busy}
          className="btn-gold w-full rounded-lg py-3 font-semibold text-indigo-950 disabled:opacity-60"
        >
          {busy ? "Signing in…" : "Sign in"}
        </button>
      </form>
      <p className="mt-4 text-center text-xs text-slate-500">
        Parents: use your child’s admission number as your username. Forgot your password? Please contact the school office on <a href="tel:+919939728547" className="font-semibold text-indigo-800">9939728547</a>.
      </p>
    </div>
  );
}
