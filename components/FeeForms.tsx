"use client";

import { ActionForm, input } from "@/components/ActionForm";
import { addStructure, addFeeItem, recordPayment, reversePayment, applyAllFees } from "@/app/admin/fees/actions";

export function StructureForm({ classes }: { classes: { id: number; label: string }[] }) {
  return (
    <ActionForm action={addStructure} submitLabel="Save fee & add to students" className="space-y-3">
      <div className="grid gap-3 md:grid-cols-5">
        <input name="fee_head" required placeholder="Fee name (e.g. Tuition Term 1)" className={input} />
        <input name="amount" required inputMode="decimal" placeholder="Amount ₹" className={input} />
        <input name="due_date" required type="date" className={input} />
        <select name="student_type" className={input} defaultValue="school">
          <option value="school">School fee</option>
          <option value="hostel">Hostel fee</option>
        </select>
        <select name="class_id" className={input} defaultValue="">
          <option value="">All classes</option>
          {classes.map((c) => <option key={c.id} value={c.id}>Class {c.label}</option>)}
        </select>
      </div>
    </ActionForm>
  );
}

export function ApplyAllForm() {
  return <ActionForm action={applyAllFees} submitLabel="Add fees to new students" className="space-y-2"><span /></ActionForm>;
}

export function ExtraFeeForm({ studentId, today }: { studentId: number; today: string }) {
  return (
    <ActionForm action={addFeeItem} submitLabel="Add fee" className="space-y-3">
      <input type="hidden" name="student_id" value={studentId} />
      <div className="grid gap-3 md:grid-cols-3">
        <input name="fee_head" required placeholder="e.g. Bus fee" className={input} />
        <input name="amount" required inputMode="decimal" placeholder="Amount ₹" className={input} />
        <input name="due_date" required type="date" defaultValue={today} className={input} />
      </div>
    </ActionForm>
  );
}

export function PaymentForm({
  studentId, today, items,
}: {
  studentId: number; today: string;
  items: { id: number; label: string; balance: number }[];
}) {
  return (
    <ActionForm action={recordPayment} submitLabel="Save payment" className="space-y-3">
      <input type="hidden" name="student_id" value={studentId} />
      <div className="grid gap-3 md:grid-cols-4">
        <select name="fee_item_id" required className={input} defaultValue={items[0]?.id}>
          {items.map((i) => <option key={i.id} value={i.id}>{i.label} — due ₹{i.balance.toLocaleString("en-IN")}</option>)}
        </select>
        <input name="amount" required inputMode="decimal" placeholder="Amount ₹" className={input} />
        <select name="mode" className={input} defaultValue="cash">
          <option value="cash">Cash</option>
          <option value="upi">UPI</option>
          <option value="cheque">Cheque</option>
        </select>
        <input name="paid_on" type="date" required defaultValue={today} className={input} />
      </div>
    </ActionForm>
  );
}

export function ReverseForm({ paymentId, studentId }: { paymentId: number; studentId: number }) {
  return (
    <ActionForm action={reversePayment} submitLabel="Reverse" className="flex flex-wrap items-center gap-2">
      <input type="hidden" name="payment_id" value={paymentId} />
      <input type="hidden" name="student_id" value={studentId} />
      <input name="note" required placeholder="Reason" className="rounded-lg border border-slate-300 px-2 py-1 text-xs text-slate-900" />
    </ActionForm>
  );
}
