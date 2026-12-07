const { z } = require("zod");

const PROPERTY_TYPES = ["single-family", "apartment", "apartment-building", "portfolio", "mixed-use"];
const TENANCY_STATUSES = ["fully-let", "partly-let", "vacant"];
const CONTACT_PREFERENCES = ["phone", "email"];
const LEAD_STATUSES = ["new", "contacted", "valuation-planned", "offer-made", "closed"];
const LOCALES = ["nl", "en"];

// Dutch postcode (1234 AB) or German PLZ (12345).
const POSTCODE = /^(\d{4}\s?[A-Za-z]{2}|\d{5})$/;
const PHONE = /^\+?[\d\s()-]{8,20}$/;

const trimmed = (max) => z.string().trim().max(max);

const createLeadSchema = z.object({
  fullName: trimmed(120).min(2, "Enter your full name"),
  email: z.email("Enter a valid email address").trim().toLowerCase().max(160),
  phone: trimmed(30).regex(PHONE, "Enter a valid phone number"),
  preferredContact: z.enum(CONTACT_PREFERENCES).default("phone"),
  propertyType: z.enum(PROPERTY_TYPES),
  units: z.coerce.number().int().min(1).max(500),
  tenancyStatus: z.enum(TENANCY_STATUSES),
  postcode: trimmed(10).regex(POSTCODE, "Enter a valid postcode"),
  city: trimmed(80).min(2, "Enter the city"),
  message: trimmed(2000).optional().default(""),
  locale: z.enum(LOCALES).default("nl"),
  consent: z.literal(true, { error: "Consent is required" }),
  // Honeypot: real visitors never see this field, so it must stay empty.
  website: z.string().max(0).optional().default(""),
});

const listLeadsQuerySchema = z.object({
  status: z.enum(LEAD_STATUSES).optional(),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  page: z.coerce.number().int().min(1).default(1),
});

module.exports = {
  createLeadSchema,
  listLeadsQuerySchema,
  PROPERTY_TYPES,
  TENANCY_STATUSES,
  LEAD_STATUSES,
};
