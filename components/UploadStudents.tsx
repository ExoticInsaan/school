"use client";

import { useState } from "react";
import { readSheet } from "read-excel-file/browser";
import { applyFeesAfterImport, importStudents, type ImportResult, type StudentRow } from "@/app/admin/actions";

const norm = (h: unknown) => String(h ?? "").toLowerCase().replace(/[^a-z0-9]/g, "");
const MAP: Record<string, keyof StudentRow> = {
  admissionno: "admission_no", admissionnumber: "admission_no", admission: "admission_no",
  studentname: "student_name", name: "student_name",
  class: "class_name", classname: "class_name",
  section: "section",
  type: "type",
  parentname: "parent_name", fathername: "parent_name",
  parentphone: "parent_phone", phone: "parent_phone", mobile: "parent_phone",
  password: "password",
  siblingof: "sibling_of",
};
const BATCH = 25;

export default function UploadStudents() {
  const [rows, setRows] = useState<StudentRow[]>([]);
  const [results, setResults] = useState<ImportResult[]>([]);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    setResults([]); setError(""); setRows([]);
    if (!file) return;
    try {
      const data = await readSheet(file);
      const [head, ...body] = data;
      const cols = head.map((h) => MAP[norm(h)]);
      if (!cols.includes("admission_no") || !cols.includes("student_name") || !cols.includes("class_name")) {
        setError("The sheet needs columns: Admission No, Student Name, Class.");
        return;
      }
      const parsed = body
        .filter((r) => r.some((c) => c !== null && String(c).trim() !== ""))
        .map((r) => {
          const o: Record<string, string> = {};
          cols.forEach((k, i) => { if (k) o[k] = r[i] == null ? "" : String(r[i]).trim(); });
          return o as unknown as StudentRow;
        });
      setRows(parsed);
    } catch {
      setError("Could not read this file. Please upload an .xlsx Excel file.");
    }
  }

  async function start() {
    setBusy(true); setResults([]);
    for (let i = 0; i < rows.length; i += BATCH) {
      const res = await importStudents(rows.slice(i, i + BATCH));
      setResults((prev) => [...prev, ...res]);
    }
    await applyFeesAfterImport();
    setBusy(false);
  }

  function download(name: string, text: string) {
    const url = URL.createObjectURL(new Blob([text], { type: "text/csv" }));
    const a = document.createElement("a");
    a.href = url; a.download = name; a.click(); URL.revokeObjectURL(url);
  }
  const csv = (lines: string[][]) => lines.map((l) => l.map((v) => `"${v.replace(/"/g, '""')}"`).join(",")).join("\n");

  const created = results.filter((r) => r.status === "created");
  const skipped = results.filter((r) => r.status === "skipped").length;
  const failed = results.filter((r) => r.status === "error");

  return (
    <div className="space-y-5">
      <div className="rounded-2xl bg-white p-5 shadow ring-1 ring-indigo-100 text-sm text-slate-700">
        <p className="font-semibold text-indigo-900">Excel columns</p>
        <p className="mt-1">
          <b>Admission No</b>, <b>Student Name</b>, <b>Class</b> are required. Optional: Section, Type (school / hostel / both),
          Parent Name, Parent Phone, Password (blank = auto), Sibling Of (admission no of the first child, to share one parent login).
        </p>
        <button type="button" className="mt-3 font-semibold text-indigo-900 underline"
          onClick={() => download("students-template.csv", csv([
            ["Admission No", "Student Name", "Class", "Section", "Type", "Parent Name", "Parent Phone", "Password", "Sibling Of"],
            ["2024/0318", "Aarav Sharma", "8", "A", "both", "Rakesh Sharma", "9876543210", "", ""],
          ]))}>
          Download sample sheet (open in Excel, save as .xlsx)
        </button>
      </div>

      <div className="rounded-2xl bg-white p-5 shadow ring-1 ring-indigo-100">
        <input type="file" accept=".xlsx" onChange={onFile} disabled={busy} className="text-sm" />
        {error && <p className="mt-3 text-sm font-medium text-red-600">{error}</p>}
        {rows.length > 0 && !results.length && (
          <div className="mt-4">
            <p className="text-sm text-slate-700">{rows.length} students found in the sheet.</p>
            <button onClick={start} className="btn-gold mt-2 rounded-lg px-5 py-2 text-sm font-semibold text-indigo-950">
              Start import
            </button>
          </div>
        )}
        {(busy || results.length > 0) && (
          <div className="mt-4">
            <div className="h-3 w-full overflow-hidden rounded-full bg-indigo-100">
              <div className="h-full bg-amber-400 transition-all" style={{ width: `${Math.round((results.length / rows.length) * 100)}%` }} />
            </div>
            <p className="mt-2 text-sm text-slate-700">
              {results.length} / {rows.length} done — {created.length} added, {skipped} skipped, {failed.length} failed
            </p>
          </div>
        )}
        {!busy && results.length > 0 && (
          <div className="mt-4 space-y-3">
            {created.some((r) => r.password) && (
              <button className="rounded-lg bg-indigo-900 px-4 py-2 text-sm font-semibold text-white"
                onClick={() => download("parent-logins.csv", csv([
                  ["Admission No", "Student", "Login (admission number)", "Password"],
                  ...created.filter((r) => r.password).map((r) => [r.admission_no, r.student_name, r.admission_no, r.password!]),
                ]))}>
                Download parent logins (keep this file safe)
              </button>
            )}
            {failed.length > 0 && (
              <ul className="list-disc pl-5 text-sm text-red-600">
                {failed.slice(0, 50).map((r, i) => <li key={i}>{r.admission_no || "(blank)"}: {r.message}</li>)}
              </ul>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
