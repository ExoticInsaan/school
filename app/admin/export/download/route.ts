import { NextResponse, type NextRequest } from "next/server";
import writeXlsxFile from "write-excel-file/universal";
import { getSessionProfile } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { todayIST } from "@/lib/format";
import { buildExport, ExportError, type ExportRange } from "@/lib/exportData";

const DATE = /^\d{4}-\d{2}-\d{2}$/;

// Excel download for the admin only. Teachers and parents are sent away; the database rules still apply on top.
export async function GET(req: NextRequest) {
  const session = await getSessionProfile();
  if (!session) return NextResponse.redirect(new URL("/login", req.url));
  if (session.profile.role !== "admin") return NextResponse.redirect(new URL("/portal", req.url));

  const back = (message: string) => {
    const url = new URL("/admin/export", req.url);
    url.searchParams.set("error", message);
    return NextResponse.redirect(url);
  };

  const p = req.nextUrl.searchParams;
  const range: ExportRange = {};
  const from = p.get("from") ?? "";
  const to = p.get("to") ?? "";
  if (from) { if (!DATE.test(from)) return back("The From date is not valid."); range.from = from; }
  if (to) { if (!DATE.test(to)) return back("The To date is not valid."); range.to = to; }
  if (range.from && range.to && range.from > range.to) return back("The From date must be before the To date.");
  const classId = Number(p.get("class"));
  if (classId > 0) range.classId = classId;

  try {
    const db = await createClient();
    const file = await buildExport(db, p.get("kind") ?? "", range, todayIST());
    const blob = await writeXlsxFile(file.sheets.map((s) => ({ data: s.data, sheet: s.sheet, columns: s.columns }))).toBlob();
    return new NextResponse(await blob.arrayBuffer(), {
      headers: {
        "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        "Content-Disposition": `attachment; filename="${file.name}.xlsx"`,
        "Cache-Control": "no-store",
      },
    });
  } catch (e) {
    return back(e instanceof ExportError ? e.message : "Could not create the file. Please try again.");
  }
}
