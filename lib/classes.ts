const ROMAN: Record<string, string> = {
  I: "1", II: "2", III: "3", IV: "4", V: "5", VI: "6", VII: "7", VIII: "8", IX: "9", X: "10", XI: "11", XII: "12",
};

/** Turns what the manager typed ("8", "8-A", "8A", "Class 8 B", "07", "VII", "1st", "UKG-B", "Nursery") into a class and a section. */
export function parseClass(rawClass: unknown, rawSection?: unknown) {
  let cls = String(rawClass ?? "").trim().replace(/^class\s*/i, "");
  let section = String(rawSection ?? "").trim();

  // number + section letter: "8A", "8-A", "8 B"
  let m = cls.match(/^(\d{1,2})\s*[-_/ ]?\s*([A-Za-z])$/);
  // word + separator + section letter: "UKG-B", "Nursery A" (needs a separator so "Nursery" itself is left alone)
  if (!m) m = cls.match(/^([A-Za-z]{2,10})\s*[-_/ ]\s*([A-Za-z])$/);
  if (m) {
    cls = m[1];
    if (!section) section = m[2];
  }

  cls = cls.replace(/^(\d{1,2})(st|nd|rd|th)$/i, "$1"); // 1st, 2nd, 8th
  if (/^\d+$/.test(cls)) cls = String(Number(cls)); // 07 -> 7
  else if (ROMAN[cls.toUpperCase()]) cls = ROMAN[cls.toUpperCase()]; // VII -> 7
  return { class_name: cls, section: (section || "A").toUpperCase() };
}
