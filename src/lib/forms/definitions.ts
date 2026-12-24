/**
 * The three public forms (brief section 8, decisions R5-35 and the contact
 * privacy tick box). Each field list drives both the browser check and the
 * server check, so they cannot drift apart.
 *
 * Safeguarding: never add fields for children's names, health information,
 * case histories or home addresses (CLAUDE.md rule 3).
 */
export type FieldKind = "text" | "email" | "tel" | "textarea" | "select" | "checkbox";

export type FieldDef = {
  name: string;
  label: string;
  kind: FieldKind;
  required: boolean;
  /** Longest accepted answer, in characters. */
  max?: number;
  autoComplete?: string;
  options?: readonly string[];
  /** Spans both columns. */
  wide?: boolean;
  /** Message shown when a required field is empty (or a box isn't ticked). */
  requiredMessage: string;
};

export type FormId = "contact" | "volunteer" | "partner";

export const programAreas = [
  "Health & Hygiene Promotion",
  "Education Awareness & Sensitization",
  "Trauma Healing & Social Services",
  "Psychosocial Counseling",
  "Livelihood & Skills Training",
] as const;

export const organizationTypes = ["NGO", "Civil society organization", "Community group", "Institution", "Development organization", "Other"] as const;

export const forms: Record<FormId, { title: string; submitLabel: string; fields: FieldDef[] }> = {
  contact: {
    title: "Send us a message",
    submitLabel: "Send message",
    fields: [
      { name: "fullName", label: "Full Name", kind: "text", required: true, max: 120, autoComplete: "name", requiredMessage: "Enter your full name." },
      { name: "email", label: "Email Address", kind: "email", required: true, max: 254, autoComplete: "email", requiredMessage: "Enter your email address." },
      { name: "phone", label: "Phone Number", kind: "tel", required: false, max: 40, autoComplete: "tel", requiredMessage: "" },
      { name: "organization", label: "Organization", kind: "text", required: false, max: 160, autoComplete: "organization", requiredMessage: "" },
      { name: "subject", label: "Subject", kind: "text", required: true, max: 160, wide: true, requiredMessage: "Enter a subject." },
      { name: "message", label: "Message", kind: "textarea", required: true, max: 3000, wide: true, requiredMessage: "Enter your message." },
      { name: "privacy", label: "I have read the privacy notice.", kind: "checkbox", required: true, wide: true, requiredMessage: "Tick the box to confirm you have read the privacy notice." },
    ],
  },
  volunteer: {
    title: "Volunteer form",
    submitLabel: "Send volunteer form",
    fields: [
      { name: "fullName", label: "Full Name", kind: "text", required: true, max: 120, autoComplete: "name", requiredMessage: "Enter your full name." },
      { name: "email", label: "Email", kind: "email", required: true, max: 254, autoComplete: "email", requiredMessage: "Enter your email address." },
      { name: "phone", label: "Phone", kind: "tel", required: true, max: 40, autoComplete: "tel", requiredMessage: "Enter your phone number." },
      { name: "area", label: "Area of interest", kind: "select", required: true, options: programAreas, requiredMessage: "Choose an area of interest." },
      { name: "experience", label: "Relevant experience or skills", kind: "text", required: false, max: 500, requiredMessage: "" },
      { name: "availability", label: "Availability", kind: "text", required: false, max: 200, requiredMessage: "" },
      { name: "message", label: "Short message", kind: "textarea", required: true, max: 2000, wide: true, requiredMessage: "Enter a short message." },
      { name: "consent", label: "I agree that MATCH may contact me about volunteering.", kind: "checkbox", required: true, wide: true, requiredMessage: "Tick the box to agree that MATCH may contact you." },
    ],
  },
  partner: {
    title: "Partner inquiry",
    submitLabel: "Send partner inquiry",
    fields: [
      { name: "organizationName", label: "Organization name", kind: "text", required: true, max: 160, autoComplete: "organization", requiredMessage: "Enter your organization's name." },
      { name: "contactName", label: "Contact person's name", kind: "text", required: true, max: 120, autoComplete: "name", requiredMessage: "Enter the contact person's name." },
      { name: "email", label: "Work email", kind: "email", required: true, max: 254, autoComplete: "work email", requiredMessage: "Enter a work email address." },
      { name: "phone", label: "Telephone", kind: "tel", required: false, max: 40, autoComplete: "work tel", requiredMessage: "" },
      { name: "organizationType", label: "Organization type", kind: "select", required: true, options: organizationTypes, requiredMessage: "Choose an organization type." },
      { name: "area", label: "Area of potential collaboration", kind: "select", required: true, options: [...programAreas, "More than one area"], requiredMessage: "Choose an area of collaboration." },
      { name: "message", label: "Message", kind: "textarea", required: true, max: 3000, wide: true, requiredMessage: "Enter your message." },
      { name: "consent", label: "I agree that MATCH may contact me about this inquiry.", kind: "checkbox", required: true, wide: true, requiredMessage: "Tick the box to agree that MATCH may contact you." },
    ],
  },
};

export function isFormId(value: unknown): value is FormId {
  return value === "contact" || value === "volunteer" || value === "partner";
}
