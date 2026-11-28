"use server";

import { createClient } from "@/lib/supabase/server";

export type EnquiryState = { ok?: boolean; message?: string } | null;

const clean = (v: FormDataEntryValue | null, max = 200) => String(v ?? "").trim().slice(0, max) || null;
const mobile = (v: FormDataEntryValue | null) => {
  const d = String(v ?? "").replace(/[\s\-()]/g, "").replace(/^(\+91|91|0)(?=\d{10}$)/, "");
  return /^[6-9]\d{9}$/.test(d) ? d : null;
};
const pick = <T extends string>(v: FormDataEntryValue | null, allowed: readonly T[]) =>
  (allowed as readonly string[]).includes(String(v)) ? (String(v) as T) : null;

export async function submitEnquiry(_prev: EnquiryState, fd: FormData): Promise<EnquiryState> {
  // hidden trap field: real people never fill it, simple bots do
  if (String(fd.get("website") ?? "").trim()) return { ok: true };

  const name = clean(fd.get("student_name"), 120);
  const class_sought = clean(fd.get("class_sought"), 40);
  const father = clean(fd.get("father_name"), 120);
  const mother = clean(fd.get("mother_name"), 120);
  const guardian = clean(fd.get("guardian_name"), 120);
  const phone = mobile(fd.get("mobile"));
  const whatsappRaw = String(fd.get("whatsapp") ?? "").trim();
  const altRaw = String(fd.get("alt_mobile") ?? "").trim();
  const whatsapp = whatsappRaw ? mobile(whatsappRaw) : null;
  const alt_mobile = altRaw ? mobile(altRaw) : null;
  const email = clean(fd.get("email"), 200);
  const pin = clean(fd.get("pin_code"), 6);
  const dobRaw = String(fd.get("dob") ?? "");

  if (!name || name.length < 2) return { ok: false, message: "Please enter the student's full name." };
  if (!class_sought) return { ok: false, message: "Please choose the class you are seeking admission for." };
  if (!father && !mother && !guardian) return { ok: false, message: "Please enter the father's, mother's or guardian's name." };
  if (!phone) return { ok: false, message: "Please enter a valid 10-digit mobile number." };
  if (whatsappRaw && !whatsapp) return { ok: false, message: "The WhatsApp number is not a valid 10-digit mobile number." };
  if (altRaw && !alt_mobile) return { ok: false, message: "The alternate mobile number is not valid." };
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { ok: false, message: "Please check the email address." };
  if (pin && !/^\d{6}$/.test(pin)) return { ok: false, message: "PIN code should be 6 digits." };
  const today = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });
  const dob = /^\d{4}-\d{2}-\d{2}$/.test(dobRaw) && dobRaw <= today ? dobRaw : null;
  if (dobRaw && !dob) return { ok: false, message: "Please check the date of birth." };
  if (fd.get("agreed") !== "on") return { ok: false, message: "Please tick the declaration to send the enquiry." };

  const admission_type = pick(fd.get("admission_type"), ["day", "boarding"] as const);
  const hostel_requirement = pick(fd.get("hostel_requirement"), ["boys", "girls", "none"] as const);
  const wantsHostel = admission_type === "boarding" || hostel_requirement === "boys" || hostel_requirement === "girls";
  const transportRaw = String(fd.get("transport") ?? "");

  // Public visitors are signed out, so this runs as the public role; the database only allows adding a row.
  const supabase = await createClient();
  const { error } = await supabase.from("enquiries").insert({
    name,
    phone,
    interested_in: wantsHostel ? "hostel" : "school",
    message: clean(fd.get("message"), 2000),
    dob,
    gender: pick(fd.get("gender"), ["male", "female", "other"] as const),
    class_sought,
    academic_session: clean(fd.get("academic_session"), 20),
    medium: pick(fd.get("medium"), ["english", "hindi"] as const),
    previous_school: clean(fd.get("previous_school"), 200),
    last_class: clean(fd.get("last_class"), 40),
    father_name: father,
    mother_name: mother,
    guardian_name: guardian,
    relationship: clean(fd.get("relationship"), 40),
    father_occupation: clean(fd.get("father_occupation"), 100),
    mother_occupation: clean(fd.get("mother_occupation"), 100),
    whatsapp,
    alt_mobile,
    email,
    address: clean(fd.get("address"), 500),
    village: clean(fd.get("village"), 100),
    district: clean(fd.get("district"), 100),
    state: clean(fd.get("state"), 100),
    pin_code: pin,
    admission_type,
    hostel_requirement,
    transport: transportRaw === "yes" ? true : transportRaw === "no" ? false : null,
    agreed: true,
  });
  if (error) return { ok: false, message: "Sorry, we could not send your enquiry. Please call the school office." };
  return { ok: true };
}
