import { forms, type FormId } from "./definitions";
import type { FormValues } from "./validate";

const ESCAPES: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };

export function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (c) => ESCAPES[c]!);
}

/** Removes line breaks and control characters so a value can't add email headers. */
export function headerSafe(value: string): string {
  return value.replace(/[\r\n\u0000-\u001f\u007f]+/g, " ").trim().slice(0, 200);
}

const SUBJECTS: Record<FormId, (d: FormValues) => string> = {
  contact: (d) => `Website message: ${d.subject}`,
  volunteer: (d) => `Volunteer form: ${d.fullName}`,
  partner: (d) => `Partner inquiry: ${d.organizationName}`,
};

/** The notification email MATCH will receive once sending is switched on. Every value is escaped. */
export function buildEmail(id: FormId, data: FormValues): { subject: string; replyTo: string; text: string; html: string } {
  const rows = forms[id].fields
    .filter((f) => f.kind !== "checkbox")
    .map((f) => ({ label: f.label, value: (data[f.name] ?? "").trim() || "(not given)" }));
  const text = rows.map((r) => `${r.label}:\n${r.value}`).join("\n\n");
  const html = `<table cellpadding="6" style="border-collapse:collapse;font-family:Verdana,sans-serif">${rows
    .map((r) => `<tr><th align="left" valign="top">${escapeHtml(r.label)}</th><td style="white-space:pre-wrap">${escapeHtml(r.value)}</td></tr>`)
    .join("")}</table>`;
  return { subject: headerSafe(SUBJECTS[id](data)), replyTo: headerSafe(data.email ?? ""), text, html };
}
