"use server";

import { headers } from "next/headers";
import { apiFetch } from "@/lib/api";
import { isLocale } from "@/lib/i18n";
import { formDataToLead, leadSchema, toFieldErrors, type FieldErrors } from "@/schemas/lead";

export type LeadFormState =
  | { status: "idle" }
  | { status: "success"; reference: string; duplicate: boolean }
  | { status: "error"; error: "invalid" | "generic" | "rateLimited"; fieldErrors?: FieldErrors };

/**
 * Validates the lead form on the server and forwards it to the API.
 * The browser never calls the API directly, so its URL stays private.
 */
export async function submitLead(_prev: LeadFormState, formData: FormData): Promise<LeadFormState> {
  // Honeypot: bots fill every field. Pretend success so they do not retry.
  if (formData.get("website")) return { status: "success", reference: "HB-0000-00000", duplicate: false };

  const parsed = leadSchema.safeParse(formDataToLead(formData));
  if (!parsed.success) return { status: "error", error: "invalid", fieldErrors: toFieldErrors(parsed.error) };

  const localeValue = String(formData.get("locale") ?? "nl");
  const locale = isLocale(localeValue) ? localeValue : "nl";
  const forwardedFor = (await headers()).get("x-forwarded-for") ?? "";

  try {
    const res = await apiFetch("/leads", {
      method: "POST",
      headers: forwardedFor ? { "x-forwarded-for": forwardedFor } : undefined,
      body: JSON.stringify({ ...parsed.data, locale }),
      cache: "no-store",
    });
    if (res.status === 429) return { status: "error", error: "rateLimited" };
    if (!res.ok) return { status: "error", error: "generic" };

    const { data } = await res.json();
    return { status: "success", reference: data.reference, duplicate: Boolean(data.duplicate) };
  } catch {
    return { status: "error", error: "generic" };
  }
}
