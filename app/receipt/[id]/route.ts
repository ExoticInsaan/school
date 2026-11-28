import { NextResponse, type NextRequest } from "next/server";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { createClient } from "@/lib/supabase/server";

// Receipt PDF, generated on demand. Row-level security decides who can see a payment:
// the admin sees all, a parent only their own child's.
export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();
  const { data: p } = await supabase
    .from("payments")
    .select("id, amount, mode, paid_on, receipt_no, reversed, student_id, fee_item_id, students(admission_no, full_name, student_type, classes(class_name, section)), fee_items(fee_head, amount)")
    .eq("id", Number(id)).single();
  if (!p || p.reversed) return new NextResponse("Receipt not found", { status: 404 });

  const st = Array.isArray(p.students) ? p.students[0] : p.students;
  const cls = st ? (Array.isArray(st.classes) ? st.classes[0] : st.classes) : null;
  const fi = Array.isArray(p.fee_items) ? p.fee_items[0] : p.fee_items;
  const { data: bal } = await supabase.from("fee_status").select("balance").eq("fee_item_id", p.fee_item_id).single();

  const pdf = await PDFDocument.create();
  const page = pdf.addPage([420, 520]);
  const font = await pdf.embedFont(StandardFonts.Helvetica);
  const bold = await pdf.embedFont(StandardFonts.HelveticaBold);
  const navy = rgb(0.18, 0.19, 0.45);
  const money = (n: number) => "Rs. " + Number(n).toLocaleString("en-IN", { maximumFractionDigits: 2 });
  const date = new Date(p.paid_on + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

  page.drawRectangle({ x: 0, y: 450, width: 420, height: 70, color: navy });
  page.drawText("Gyan Jyoti Public School", { x: 24, y: 487, size: 18, font: bold, color: rgb(1, 1, 1) });
  page.drawText("Mushkan Residential  |  Fee Receipt", { x: 24, y: 466, size: 10, font, color: rgb(0.9, 0.9, 1) });

  let y = 420;
  const row = (label: string, value: string, strong = false) => {
    page.drawText(label, { x: 24, y, size: 10, font, color: rgb(0.4, 0.4, 0.45) });
    page.drawText(value, { x: 150, y, size: 11, font: strong ? bold : font, color: rgb(0.1, 0.1, 0.15) });
    y -= 26;
  };
  row("Receipt no", p.receipt_no, true);
  row("Date", date);
  row("Student", st?.full_name ?? "", true);
  row("Admission no", st?.admission_no ?? "");
  row("Class", cls ? `${cls.class_name}-${cls.section}` : "-");
  row("Fee", fi?.fee_head ?? "");
  row("Payment mode", String(p.mode).toUpperCase());
  y -= 6;
  page.drawLine({ start: { x: 24, y: y + 14 }, end: { x: 396, y: y + 14 }, thickness: 1, color: navy });
  page.drawText("Amount received", { x: 24, y: y - 8, size: 12, font: bold, color: navy });
  page.drawText(money(p.amount), { x: 230, y: y - 10, size: 18, font: bold, color: navy });
  y -= 44;
  row("Balance on this fee", money(Number(bal?.balance ?? 0)));
  page.drawText("This is a computer-generated receipt.", { x: 24, y: 40, size: 9, font, color: rgb(0.5, 0.5, 0.55) });

  const bytes = await pdf.save();
  return new NextResponse(Buffer.from(bytes), {
    headers: { "Content-Type": "application/pdf", "Content-Disposition": `inline; filename="${p.receipt_no}.pdf"` },
  });
}
