import { STATUS_STYLE } from "@/lib/format";

export default function StatusChip({ status }: { status: string }) {
  return (
    <span className={`rounded-full px-3 py-1 text-xs font-bold ${STATUS_STYLE[status] ?? "bg-slate-100 text-slate-500"}`}>
      {status}
    </span>
  );
}
