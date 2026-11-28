"use server";

import { revalidatePath } from "next/cache";
import { requireRole } from "@/lib/auth";
import { FEATURES } from "@/lib/features";
import { createClient } from "@/lib/supabase/server";
import type { FormState } from "@/app/admin/actions";

const num = (v: FormDataEntryValue | null) => Number(String(v ?? "").replace(/,/g, ""));

export async function addStructure(_prev: FormState, fd: FormData): Promise<FormState> {
  await requireRole("admin");
  if (!FEATURES.fees) throw new Error("Fees are switched off.");
  const supabase = await createClient();
  const fee_head = String(fd.get("fee_head") ?? "").trim();
  const amount = num(fd.get("amount"));
  const due_date = String(fd.get("due_date") ?? "");
  const student_type = String(fd.get("student_type") ?? "school");
  const classId = String(fd.get("class_id") ?? "");
  if (!fee_head || !(amount >= 0) || !due_date) return { ok: false, message: "Fee name, amount and due date are required" };

  const { data, error } = await supabase
    .from("fee_structure")
    .insert({ fee_head, amount, due_date, student_type, class_id: classId ? Number(classId) : null })
    .select("id").single();
  if (error || !data) return { ok: false, message: "Could not save the fee" };

  const { data: n } = await supabase.rpc("apply_fee_structure", { sid: data.id });
  revalidatePath("/admin/fees/structure");
  return { ok: true, message: `Fee saved and added to ${n ?? 0} students.` };
}

export async function applyAllFees(_prev: FormState): Promise<FormState> {
  await requireRole("admin");
  if (!FEATURES.fees) throw new Error("Fees are switched off.");
  const supabase = await createClient();
  const { data: n, error } = await supabase.rpc("apply_fee_structure", {});
  if (error) return { ok: false, message: "Could not apply fees" };
  revalidatePath("/admin/fees");
  return { ok: true, message: n ? `${n} new fee entries added to students.` : "Everyone is already up to date." };
}

export async function removeStructure(fd: FormData) {
  await requireRole("admin");
  if (!FEATURES.fees) throw new Error("Fees are switched off.");
  const supabase = await createClient();
  await supabase.from("fee_structure").delete().eq("id", Number(fd.get("id")));
  revalidatePath("/admin/fees/structure");
}

export async function addFeeItem(_prev: FormState, fd: FormData): Promise<FormState> {
  await requireRole("admin");
  if (!FEATURES.fees) throw new Error("Fees are switched off.");
  const supabase = await createClient();
  const student_id = Number(fd.get("student_id"));
  const fee_head = String(fd.get("fee_head") ?? "").trim();
  const amount = num(fd.get("amount"));
  const due_date = String(fd.get("due_date") ?? "");
  if (!fee_head || !(amount > 0) || !due_date) return { ok: false, message: "Fee name, amount and due date are required" };
  const { error } = await supabase.from("fee_items").insert({ student_id, fee_head, amount, due_date });
  if (error) return { ok: false, message: error.code === "23505" ? "This fee already exists for the student" : "Could not add the fee" };
  revalidatePath(`/admin/fees/${student_id}`);
  return { ok: true, message: "Fee added." };
}

export async function recordPayment(_prev: FormState, fd: FormData): Promise<FormState> {
  await requireRole("admin");
  if (!FEATURES.fees) throw new Error("Fees are switched off.");
  const supabase = await createClient();
  const student_id = Number(fd.get("student_id"));
  const fee_item_id = Number(fd.get("fee_item_id"));
  const amount = num(fd.get("amount"));
  const mode = String(fd.get("mode") ?? "cash");
  const paid_on = String(fd.get("paid_on") ?? "");
  if (!fee_item_id) return { ok: false, message: "Choose which fee is being paid" };
  if (!(amount > 0)) return { ok: false, message: "Enter an amount" };
  if (!["cash", "upi", "cheque"].includes(mode)) return { ok: false, message: "Choose a payment mode" };

  const { data: item } = await supabase
    .from("fee_status").select("balance, fee_head").eq("fee_item_id", fee_item_id).eq("student_id", student_id).single();
  if (!item) return { ok: false, message: "Fee not found" };
  if (amount > Number(item.balance))
    return { ok: false, message: `Amount is more than the balance (₹${Number(item.balance).toLocaleString("en-IN")}) for ${item.fee_head}` };

  const { data: pay, error } = await supabase
    .from("payments").insert({ student_id, fee_item_id, amount, mode, paid_on })
    .select("id, receipt_no").single();
  if (error || !pay) return { ok: false, message: "Could not save the payment" };
  revalidatePath(`/admin/fees/${student_id}`);
  revalidatePath("/admin/fees");
  return { ok: true, message: `Payment saved. Receipt ${pay.receipt_no} — see Payment history below.` };
}

export async function reversePayment(_prev: FormState, fd: FormData): Promise<FormState> {
  await requireRole("admin");
  if (!FEATURES.fees) throw new Error("Fees are switched off.");
  const supabase = await createClient();
  const id = Number(fd.get("payment_id"));
  const student_id = Number(fd.get("student_id"));
  const note = String(fd.get("note") ?? "").trim();
  if (!note) return { ok: false, message: "Please write a reason" };
  const { error } = await supabase.from("payments").update({ reversed: true, reversal_note: note }).eq("id", id).eq("reversed", false);
  if (error) return { ok: false, message: "Could not reverse the payment" };
  revalidatePath(`/admin/fees/${student_id}`);
  revalidatePath("/admin/fees");
  return { ok: true, message: "Payment reversed." };
}
