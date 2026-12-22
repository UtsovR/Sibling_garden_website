import { SCHOOL } from "@/config/school";

/**
 * WhatsApp integration helpers.
 *
 * The school's single official WhatsApp number lives in SCHOOL.whatsappNumber.
 * Every form builds a plain-text message (WhatsApp does not render HTML or
 * tables in prefilled text), URL-encodes it, and opens wa.me. The parent
 * always presses Send themselves — nothing is auto-submitted or stored.
 */

export function whatsappUrl(message?: string): string {
  const base = `https://wa.me/${SCHOOL.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const GENERAL_GREETING =
  "Hello Sibling Garden School & Creche! 🌼 I'd love to know more about your little school.";

export type KeyValue = [label: string, value: string | undefined | null];

const DIVIDER = "━━━━━━━━━━━━━━━━";

export function buildWhatsAppMessage(opts: {
  header: string;
  title: string;
  fields: KeyValue[];
  footer?: string[];
}): string {
  const lines: string[] = [opts.header, opts.title, DIVIDER];
  for (const [label, value] of opts.fields) {
    if (value !== undefined && value !== null && String(value).trim() !== "") {
      lines.push(`${label}: ${String(value).trim()}`);
    }
  }
  lines.push(DIVIDER);
  if (opts.footer) lines.push(...opts.footer);
  return lines.join("\n");
}

/* ---------- Admission enquiry message ---------- */

export function admissionEnquiryMessage(data: {
  parentName: string;
  parentMobile: string;
  childName: string;
  childAgeDob: string;
  programme: string;
  session?: string;
  contactTime?: string;
  questions?: string;
}): string {
  return buildWhatsAppMessage({
    header: "🌈 SIBLING GARDEN SCHOOL & CRECHE",
    title: "📋 NEW ADMISSION ENQUIRY",
    fields: [
      ["👤 Parent Name", data.parentName],
      ["📱 Contact Number", data.parentMobile],
      ["🧸 Child's Name", data.childName],
      ["🎂 Child's Age / DOB", data.childAgeDob],
      ["📚 Programme", data.programme],
      ["🗓️ Admission Session", data.session],
      ["🕒 Preferred Contact Time", data.contactTime],
      ["💬 Questions", data.questions],
    ],
    footer: ["Enquiry Source: Official School Website", "Thank you! 🌼"],
  });
}

/* ---------- School visit request message ---------- */

export function visitRequestMessage(data: {
  parentName: string;
  contactNumber: string;
  childName?: string;
  childAge?: string;
  programme?: string;
  visitDate: string;
  visitTime: string;
  visitors?: string;
  message?: string;
}): string {
  return buildWhatsAppMessage({
    header: "🏫 SIBLING GARDEN SCHOOL & CRECHE",
    title: "🌸 NEW SCHOOL VISIT REQUEST",
    fields: [
      ["👤 Parent", data.parentName],
      ["📱 Mobile", data.contactNumber],
      ["🧒 Child", data.childName],
      ["🎂 Age", data.childAge],
      ["📚 Programme", data.programme],
      ["📅 Preferred Visit Date", data.visitDate],
      ["🕒 Preferred Time", data.visitTime],
      ["👨‍👩‍👧 Visitors", data.visitors],
      ["💬 Additional Message", data.message],
    ],
    footer: [
      "Request Source: Official School Website",
      "Please confirm the school visit timing.",
      "Note: This is a visit request, not an automatically confirmed appointment. The school will confirm arrangements through WhatsApp. 🌼",
    ],
  });
}

/* ---------- General contact enquiry message ---------- */

export function generalEnquiryMessage(data: {
  name: string;
  contactNumber: string;
  enquiryType: string;
  message: string;
}): string {
  return buildWhatsAppMessage({
    header: "💬 SIBLING GARDEN SCHOOL & CRECHE",
    title: "GENERAL ENQUIRY",
    fields: [
      ["👤 Name", data.name],
      ["📱 Contact", data.contactNumber],
      ["📌 Enquiry Type", data.enquiryType],
      ["💬 Message", data.message],
    ],
    footer: ["Source: Official School Website"],
  });
}
