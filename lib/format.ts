export const rupees = (n: number | string) =>
  "₹" + Number(n).toLocaleString("en-IN", { maximumFractionDigits: 2 });

export const todayIST = () =>
  new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" }); // YYYY-MM-DD

export const fmtDate = (d: string) =>
  new Date(d + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

export const STATUS_STYLE: Record<string, string> = {
  PAID: "bg-green-100 text-green-800",
  PARTIAL: "bg-amber-100 text-amber-800",
  PENDING: "bg-slate-200 text-slate-700",
  OVERDUE: "bg-red-100 text-red-700",
};
