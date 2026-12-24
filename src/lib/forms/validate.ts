import { z } from "zod";
import { forms, type FieldDef, type FormId } from "./definitions";

// Zod would otherwise test whether it may compile code at run time, which the
// Content Security Policy forbids (and the browser reports as a violation).
z.config({ jitless: true });

export type FormValues = Record<string, string>;
export type FieldErrors = Record<string, string>;

// Letters/digits plus common phone punctuation; at least 6 digits.
const PHONE = /^[+()\-.\s\d]{6,40}$/;
// No line breaks in single-line fields: blocks email header injection.
const SINGLE_LINE = /^[^\r\n]*$/;

function fieldSchema(f: FieldDef): z.ZodType<string> {
  if (f.kind === "checkbox") {
    return f.required ? z.literal("on", { error: f.requiredMessage }) : z.string();
  }
  let s = z.string().trim();
  if (f.max) s = s.max(f.max, { error: `${f.label} must be ${f.max} characters or fewer.` });
  if (f.kind !== "textarea") s = s.regex(SINGLE_LINE, { error: `${f.label} must be on one line.` });
  const filled = (v: string) => v.length > 0;

  let schema: z.ZodType<string> = s;
  if (f.kind === "email") schema = s.refine((v) => !filled(v) || z.email().safeParse(v).success, { error: "Enter an email address in the format name@example.com." });
  if (f.kind === "tel")
    schema = s.refine((v) => !filled(v) || (PHONE.test(v) && (v.match(/\d/g)?.length ?? 0) >= 6), {
      error: "Enter a phone number using digits, for example +231 77 000 0000.",
    });
  if (f.kind === "select" && f.options) {
    const options = f.options;
    schema = s.refine((v) => !filled(v) || options.includes(v), { error: f.requiredMessage });
  }
  if (f.required) schema = schema.refine((v) => v.trim().length > 0, { error: f.requiredMessage });
  return schema;
}

const schemas = Object.fromEntries(
  (Object.keys(forms) as FormId[]).map((id) => [id, z.object(Object.fromEntries(forms[id].fields.map((f) => [f.name, fieldSchema(f)])))]),
) as Record<FormId, z.ZodObject>;

/** Reads only this form's fields from submitted data (unknown fields are ignored). */
export function pickValues(id: FormId, get: (name: string) => unknown): FormValues {
  const values: FormValues = {};
  for (const f of forms[id].fields) {
    const v = get(f.name);
    values[f.name] = typeof v === "string" ? v : "";
  }
  return values;
}

/** Same rules in the browser and on the server. Returns trimmed data or one message per field. */
export function validateForm(id: FormId, values: FormValues): { ok: true; data: FormValues } | { ok: false; errors: FieldErrors } {
  const result = schemas[id].safeParse(values);
  if (result.success) return { ok: true, data: result.data as FormValues };
  const errors: FieldErrors = {};
  for (const issue of result.error.issues) {
    const key = String(issue.path[0]);
    // Keep the first message per field; "required" wins over format messages.
    if (!errors[key] || values[key]?.trim() === "") errors[key] = issue.message;
  }
  // Show required messages for empty required fields, regardless of issue order.
  for (const f of forms[id].fields) {
    if (f.required && (values[f.name] ?? "").trim() === "" && errors[f.name]) errors[f.name] = f.requiredMessage;
  }
  return { ok: false, errors };
}
