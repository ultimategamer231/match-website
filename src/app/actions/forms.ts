"use server";

import { headers } from "next/headers";
import { isFormId } from "@/lib/forms/definitions";
import { deliver } from "@/lib/forms/deliver";
import { HONEYPOT_FIELD, STARTED_FIELD, isHoneypotFilled, isRateLimited, isTooFast } from "@/lib/forms/spam";
import { pickValues, validateForm, type FieldErrors, type FormValues } from "@/lib/forms/validate";

export type FormState =
  | { status: "idle" }
  | { status: "invalid"; errors: FieldErrors; values: FormValues }
  | { status: "accepted"; delivered: boolean }
  | { status: "error"; reason: "failed" | "too-fast" | "rate-limited"; values: FormValues };

/** Checks a submission again on the server (never trust the browser), then delivers it. */
export async function submitForm(_prev: FormState, formData: FormData): Promise<FormState> {
  const id = formData.get("formId");
  if (!isFormId(id)) return { status: "error", reason: "failed", values: {} };
  const values = pickValues(id, (name) => formData.get(name));

  // A filled hidden field means a bot. Pretend success and discard it.
  if (isHoneypotFilled(formData.get(HONEYPOT_FIELD))) return { status: "accepted", delivered: false };
  if (isTooFast(formData.get(STARTED_FIELD))) return { status: "error", reason: "too-fast", values };

  const result = validateForm(id, values);
  if (!result.ok) return { status: "invalid", errors: result.errors, values };

  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
  if (isRateLimited(`${id}:${ip}`)) return { status: "error", reason: "rate-limited", values };

  try {
    const { delivered } = await deliver(id, result.data);
    return { status: "accepted", delivered };
  } catch {
    // Log the failure, never the personal details in the message.
    console.error(`Form delivery failed for the ${id} form`);
    return { status: "error", reason: "failed", values };
  }
}
