"use client";

import Link from "next/link";
import { useRef, useState, useTransition, type FormEvent, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, Check, ChevronDown, Lock } from "lucide-react";
import { submitLead, type LeadFormState } from "@/actions/submit-lead";
import type { Dictionary } from "@/dictionaries";
import { href, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import {
  CONTACT_PREFERENCES,
  PROPERTY_TYPES,
  TENANCY_STATUSES,
  contactStepSchema,
  formDataToLead,
  propertyStepSchema,
  toFieldErrors,
  type FieldErrors,
} from "@/schemas/lead";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";

type Copy = Dictionary["leadForm"];
const STEP_ONE_FIELDS = Object.keys(propertyStepSchema.shape);

const inputClass =
  "block h-12 w-full rounded-lg border border-line bg-white px-4 text-base text-ink placeholder:text-stone/60 transition-colors hover:border-stone/50 focus:border-ink focus:outline-none aria-invalid:border-alert";

function Field({
  id,
  label,
  error,
  children,
  className,
}: {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-ink">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-sm text-alert">
          {error}
        </p>
      )}
    </div>
  );
}

export function LeadForm({ locale, copy, idPrefix = "lead" }: { locale: Locale; copy: Copy; idPrefix?: string }) {
  const [state, setState] = useState<LeadFormState>({ status: "idle" });
  const [pending, startTransition] = useTransition();
  const [step, setStep] = useState<1 | 2>(1);
  const [errors, setErrors] = useState<FieldErrors>({});
  const formRef = useRef<HTMLFormElement>(null);
  const topRef = useRef<HTMLDivElement>(null);
  const [submitKey, setSubmitKey] = useState(0);
  const [done, setDone] = useState<{ reference: string; duplicate: boolean } | null>(null);

  const id = (name: string) => `${idPrefix}-${name}`;
  const err = (name: keyof FieldErrors) => (errors[name] ? copy.errors[errors[name]!] : undefined);
  const a11y = (name: keyof FieldErrors) => ({
    id: id(name),
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${id(name)}-error` : undefined,
  });

  function handleResult(result: LeadFormState) {
    setState(result);
    if (result.status === "success") {
      setDone({ reference: result.reference, duplicate: result.duplicate });
      toast({ variant: "success", title: copy.success.title, description: `${copy.success.reference}: ${result.reference}` });
    }
    if (result.status === "error") toast({ variant: "error", title: copy.errors[result.error] });
    // Server-side validation errors: show them and jump back to the step that holds the first one.
    if (result.status === "error" && result.fieldErrors) {
      setErrors(result.fieldErrors);
      if (Object.keys(result.fieldErrors).some((f) => STEP_ONE_FIELDS.includes(f))) setStep(1);
    }
    requestAnimationFrame(() => topRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }));
  }

  function validate(schema: typeof propertyStepSchema | typeof contactStepSchema) {
    const result = schema.safeParse(formDataToLead(new FormData(formRef.current!)));
    const next = result.success ? {} : toFieldErrors(result.error);
    setErrors(next);
    if (!result.success) {
      const first = Object.keys(next)[0];
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
    }
    return result.success;
  }

  function goNext() {
    if (validate(propertyStepSchema)) {
      setStep(2);
      requestAnimationFrame(() => formRef.current?.querySelector<HTMLElement>(`[name="fullName"]`)?.focus());
    }
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    // Submitting manually (instead of <form action>) keeps the typed values if the server returns an error.
    event.preventDefault();
    if (step === 1) return goNext();
    if (!validate(contactStepSchema)) return;
    const data = new FormData(event.currentTarget);
    startTransition(async () => handleResult(await submitLead(state, data)));
  }

  if (done) {
    return (
      <div ref={topRef} role="status" className="rounded-2xl border border-line bg-white p-8 md:p-10">
        <span className="grid size-12 place-items-center rounded-full bg-polder text-linen">
          <Check className="size-6" />
        </span>
        <h3 className="mt-6 text-2xl md:text-3xl">{copy.success.title}</h3>
        <p className="mt-3 text-stone">{copy.success.text}</p>
        {done.duplicate && <p className="mt-3 text-sm text-stone">{copy.success.duplicate}</p>}
        <dl className="mt-8 flex items-center justify-between gap-4 rounded-xl bg-linen px-5 py-4">
          <dt className="text-sm text-stone">{copy.success.reference}</dt>
          <dd className="font-mono text-lg font-semibold tracking-wider">{done.reference}</dd>
        </dl>
        <button
          type="button"
          onClick={() => {
            setStep(1);
            setErrors({});
            setSubmitKey((k) => k + 1);
            setDone(null);
            setState({ status: "idle" });
          }}
          className="mt-6 text-sm font-medium text-polder underline underline-offset-4 hover:text-ink"
        >
          {copy.success.again}
        </button>
      </div>
    );
  }

  const stepLabel = copy.stepLabel.replace("{current}", String(step)).replace("{total}", "2");

  return (
    <div ref={topRef} className="rounded-2xl border border-line bg-white p-6 shadow-[0_1px_0_rgba(18,36,29,0.04)] md:p-9">
      <div className="mb-7">
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium text-ink">{copy.steps[step - 1]}</span>
          <span className="text-stone" aria-live="polite">{stepLabel}</span>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2" aria-hidden>
          <span className="h-1 rounded-full bg-ink" />
          <span className={cn("h-1 rounded-full transition-colors", step === 2 ? "bg-ink" : "bg-sand")} />
        </div>
      </div>

      <form key={submitKey} ref={formRef} onSubmit={onSubmit} noValidate>
        <input type="hidden" name="locale" value={locale} />
        {/* Honeypot, hidden from people and screen readers. */}
        <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label>
            Website
            <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
          </label>
        </div>

        <fieldset hidden={step !== 1} className="grid gap-5 sm:grid-cols-2">
          <legend className="sr-only">{copy.steps[0]}</legend>
          <Field id={id("propertyType")} label={copy.fields.propertyType} error={err("propertyType")} className="sm:col-span-2">
            <div className="relative">
              <select {...a11y("propertyType")} defaultValue="" className={cn(inputClass, "appearance-none pr-10")}>
                <option value="" disabled>
                  —
                </option>
                {PROPERTY_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {copy.options.propertyType[type]}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-stone" />
            </div>
          </Field>

          <Field id={id("units")} label={copy.fields.units} error={err("units")}>
            <input {...a11y("units")} type="number" inputMode="numeric" min={1} max={500} defaultValue={1} className={inputClass} />
          </Field>

          <div>
            <span id={id("tenancyStatus")} className="mb-2 block text-sm font-medium text-ink">
              {copy.fields.tenancyStatus}
            </span>
            <div role="radiogroup" aria-labelledby={id("tenancyStatus")} className="grid grid-cols-3 gap-2">
              {TENANCY_STATUSES.map((status, i) => (
                <label
                  key={status}
                  className="flex h-12 cursor-pointer items-center justify-center rounded-lg border border-line bg-white px-2 text-center text-sm leading-tight transition-colors hover:border-stone/50 has-checked:border-ink has-checked:bg-ink has-checked:text-linen has-focus-visible:outline-2 has-focus-visible:outline-brass-deep"
                >
                  <input type="radio" name="tenancyStatus" value={status} defaultChecked={i === 0} className="sr-only" />
                  {copy.options.tenancyStatus[status]}
                </label>
              ))}
            </div>
          </div>

          <Field id={id("postcode")} label={copy.fields.postcode} error={err("postcode")}>
            <input {...a11y("postcode")} autoComplete="postal-code" placeholder={copy.placeholders.postcode} className={inputClass} />
          </Field>

          <Field id={id("city")} label={copy.fields.city} error={err("city")}>
            <input {...a11y("city")} autoComplete="address-level2" placeholder={copy.placeholders.city} className={inputClass} />
          </Field>

          <div className="pt-2 sm:col-span-2">
            <Button type="button" onClick={goNext} size="lg" className="w-full">
              {copy.next} <ArrowRight />
            </Button>
          </div>
        </fieldset>

        <fieldset hidden={step !== 2} className="grid gap-5 sm:grid-cols-2">
          <legend className="sr-only">{copy.steps[1]}</legend>
          <Field id={id("fullName")} label={copy.fields.fullName} error={err("fullName")} className="sm:col-span-2">
            <input {...a11y("fullName")} autoComplete="name" placeholder={copy.placeholders.fullName} className={inputClass} />
          </Field>

          <Field id={id("email")} label={copy.fields.email} error={err("email")}>
            <input {...a11y("email")} type="email" autoComplete="email" placeholder={copy.placeholders.email} className={inputClass} />
          </Field>

          <Field id={id("phone")} label={copy.fields.phone} error={err("phone")}>
            <input {...a11y("phone")} type="tel" autoComplete="tel" placeholder={copy.placeholders.phone} className={inputClass} />
          </Field>

          <div className="sm:col-span-2">
            <span id={id("preferredContact")} className="mb-2 block text-sm font-medium text-ink">
              {copy.fields.preferredContact}
            </span>
            <div role="radiogroup" aria-labelledby={id("preferredContact")} className="flex gap-2">
              {CONTACT_PREFERENCES.map((pref, i) => (
                <label
                  key={pref}
                  className="flex h-11 cursor-pointer items-center rounded-full border border-line px-5 text-sm transition-colors hover:border-stone/50 has-checked:border-ink has-checked:bg-ink has-checked:text-linen has-focus-visible:outline-2 has-focus-visible:outline-brass-deep"
                >
                  <input type="radio" name="preferredContact" value={pref} defaultChecked={i === 0} className="sr-only" />
                  {copy.options.preferredContact[pref]}
                </label>
              ))}
            </div>
          </div>

          <Field id={id("message")} label={copy.fields.message} className="sm:col-span-2">
            <textarea
              id={id("message")}
              name="message"
              rows={3}
              maxLength={2000}
              placeholder={copy.placeholders.message}
              className={cn(inputClass, "h-auto resize-y py-3")}
            />
          </Field>

          <div className="sm:col-span-2">
            <label className="flex cursor-pointer gap-3 text-sm leading-relaxed text-stone">
              <input
                {...a11y("consent")}
                type="checkbox"
                className="mt-0.5 size-5 shrink-0 cursor-pointer rounded border-line accent-ink"
              />
              <span>
                {copy.fields.consent}{" "}
                <Link href={href(locale, "/privacy")} className="text-ink underline underline-offset-2" target="_blank">
                  {copy.fields.privacyLink}
                </Link>
                .
              </span>
            </label>
            {errors.consent && (
              <p id={`${id("consent")}-error`} role="alert" className="mt-1.5 text-sm text-alert">
                {copy.errors[errors.consent]}
              </p>
            )}
          </div>

          <div className="flex flex-col-reverse gap-3 pt-2 sm:col-span-2 sm:flex-row">
            <Button type="button" variant="outline" size="lg" onClick={() => setStep(1)} className="sm:w-auto">
              <ArrowLeft /> {copy.back}
            </Button>
            <Button type="submit" size="lg" disabled={pending} className="flex-1">
              {pending ? copy.submitting : copy.submit}
            </Button>
          </div>
        </fieldset>
      </form>

      <p className="mt-6 flex items-center gap-2 text-xs text-stone">
        <Lock className="size-3.5" /> {copy.privacyNote}
      </p>
    </div>
  );
}
