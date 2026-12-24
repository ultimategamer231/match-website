import type { FormId } from "./definitions";
import type { FormValues } from "./validate";
import { buildEmail } from "./email";

export type DeliveryResult = { delivered: boolean };

/**
 * FORM_DELIVERY selects how accepted messages are delivered.
 *   none (default): accepted, not sent. The page says messages are not delivered yet.
 *   fail: always fails. For testing the error message only.
 * A real email service is added here later (see docs/PLAN.md section 9).
 * Never log the message contents: they contain personal details.
 */
export function deliveryMode(env: Record<string, string | undefined> = process.env): string {
  return env.FORM_DELIVERY?.trim() || "none";
}

export async function deliver(id: FormId, data: FormValues): Promise<DeliveryResult> {
  const mode = deliveryMode();
  if (mode === "none") return { delivered: false };
  if (mode === "fail") throw new Error("Delivery failed (FORM_DELIVERY=fail test mode)");
  // Built now so the escaping is exercised; sent once a provider is configured.
  buildEmail(id, data);
  throw new Error(`FORM_DELIVERY "${mode}" is not configured`);
}
