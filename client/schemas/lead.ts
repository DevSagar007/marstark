import { z } from "zod";

export const PROPERTY_TYPES = ["single-family", "apartment", "apartment-building", "portfolio", "mixed-use"] as const;
export const TENANCY_STATUSES = ["fully-let", "partly-let", "vacant"] as const;
export const CONTACT_PREFERENCES = ["phone", "email"] as const;

/** Error keys map to `leadForm.errors` in the dictionaries, so messages are translated in the UI. */
export type LeadErrorKey = "required" | "fullName" | "email" | "phone" | "postcode" | "units" | "consent";

const text = (max: number) => z.string().trim().max(max);

// Must match the API rules in server/src/modules/leads/leads.schema.js.
export const propertyStepSchema = z.object({
  propertyType: z.enum(PROPERTY_TYPES, { error: "required" }),
  units: z.coerce.number({ error: "units" }).int("units").min(1, "units").max(500, "units"),
  tenancyStatus: z.enum(TENANCY_STATUSES, { error: "required" }),
  postcode: text(10).regex(/^(\d{4}\s?[A-Za-z]{2}|\d{5})$/, "postcode"),
  city: text(80).min(2, "required"),
});

export const contactStepSchema = z.object({
  fullName: text(120).min(2, "fullName"),
  email: z.email("email").trim().max(160),
  phone: text(30).regex(/^\+?[\d\s()-]{8,20}$/, "phone"),
  preferredContact: z.enum(CONTACT_PREFERENCES).default("phone"),
  message: text(2000).optional().default(""),
  consent: z.literal(true, { error: "consent" }),
});

export const leadSchema = propertyStepSchema.extend(contactStepSchema.shape);
export type LeadInput = z.infer<typeof leadSchema>;

export type FieldErrors = Partial<Record<keyof LeadInput, LeadErrorKey>>;

export function toFieldErrors(error: z.ZodError): FieldErrors {
  const out: FieldErrors = {};
  for (const issue of error.issues) {
    const field = issue.path[0] as keyof LeadInput;
    if (!out[field]) out[field] = (issue.message as LeadErrorKey) || "required";
  }
  return out;
}

/** Reads the form's FormData into a plain object the schemas understand. */
export function formDataToLead(formData: FormData) {
  const get = (key: string) => {
    const value = formData.get(key);
    return typeof value === "string" ? value : undefined;
  };
  return {
    propertyType: get("propertyType"),
    units: get("units"),
    tenancyStatus: get("tenancyStatus"),
    postcode: get("postcode"),
    city: get("city"),
    fullName: get("fullName"),
    email: get("email"),
    phone: get("phone"),
    preferredContact: get("preferredContact"),
    message: get("message"),
    consent: get("consent") === "on",
  };
}
