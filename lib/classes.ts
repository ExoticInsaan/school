/** Turns what the manager typed ("8", "8-A", "8A", "Class 8 B", "Nursery") into a class and a section. */
export function parseClass(rawClass: unknown, rawSection?: unknown) {
  let cls = String(rawClass ?? "").trim().replace(/^class\s*/i, "");
  let section = String(rawSection ?? "").trim();
  const m = cls.match(/^(\d{1,2})\s*[-_/ ]?\s*([A-Za-z])$/); // only for numeric classes, so "Nursery" is left alone
  if (m) {
    cls = m[1];
    if (!section) section = m[2];
  }
  return { class_name: cls, section: (section || "A").toUpperCase() };
}
