"use client";

import { AnimatePresence } from "framer-motion";
import { useMemo } from "react";
import type { Dictionary } from "@/content";
import type { Locale } from "@/lib/i18n";
import { quoteSchema, todayIso } from "@/lib/validation";
import { ChipGroup, ConsentField, Honeypot, SelectField, TextArea, TextField } from "./Fields";
import { FormAlert, SubmitButton, SuccessPanel } from "./FormFeedback";
import { useInquiryForm } from "./useInquiryForm";

const initial = {
  name: "",
  company: "",
  email: "",
  phone: "",
  eventType: "",
  eventDate: "",
  guests: "",
  location: "",
  services: [] as string[],
  details: "",
  consent: false,
};

type Props = {
  form: Dictionary["form"];
  services: { id: string; title: string }[];
  locale: Locale;
};

export function QuoteForm({ form, services, locale }: Props) {
  const schema = useMemo(() => quoteSchema(form.errors, form.eventTypes.length), [form.errors, form.eventTypes.length]);
  const { values, errors, status, failure, hasErrors, formRef, setField, blur, submit, reset } = useInquiryForm({ kind: "quote", locale, schema, initial });
  const req = form.required;

  const toggleService = (value: string) =>
    setField(
      "services",
      values.services.includes(value) ? values.services.filter((s) => s !== value) : [...values.services, value],
    );

  const text = (name: "name" | "company" | "email" | "phone" | "eventDate" | "guests" | "location") => ({
    name,
    value: values[name],
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => setField(name, e.target.value),
    onBlur: () => blur(name),
    error: errors[name],
    requiredLabel: req,
  });

  return (
    <AnimatePresence mode="wait">
      {status === "success" ? (
        <SuccessPanel key="ok" form={form} onReset={reset} />
      ) : (
        <form key="form" ref={formRef} onSubmit={submit} noValidate className="relative space-y-10">
          <Honeypot />

          <div className="grid gap-6 sm:grid-cols-2">
            <TextField {...text("name")} label={form.name} required autoComplete="name" />
            <TextField {...text("company")} label={form.company} autoComplete="organization" />
            <TextField {...text("email")} label={form.email} type="email" inputMode="email" required autoComplete="email" />
            <TextField {...text("phone")} label={form.phone} type="tel" inputMode="tel" required autoComplete="tel" />
          </div>

          <div className="grid gap-6 border-t border-line pt-10 sm:grid-cols-2">
            <SelectField
              name="eventType"
              label={form.eventType}
              required
              requiredLabel={req}
              value={values.eventType}
              onChange={(e) => setField("eventType", e.target.value)}
              onBlur={() => blur("eventType")}
              error={errors.eventType}
            >
              <option value="" disabled>
                {form.eventTypePlaceholder}
              </option>
              {form.eventTypes.map((t, i) => (
                <option key={t} value={String(i)}>
                  {t}
                </option>
              ))}
            </SelectField>
            <TextField {...text("eventDate")} label={form.eventDate} type="date" onFocus={(e) => (e.currentTarget.min = todayIso())} />
            <TextField {...text("guests")} label={form.guests} type="number" inputMode="numeric" min={1} max={100000} />
            <TextField {...text("location")} label={form.location} autoComplete="address-level2" />
          </div>

          <ChipGroup
            legend={form.servicesNeeded}
            hint={form.servicesHint}
            options={services.map((s) => ({ value: s.id, label: s.title }))}
            selected={values.services}
            onToggle={toggleService}
          />

          <TextArea
            name="details"
            label={form.details}
            requiredLabel={req}
            placeholder={form.detailsPlaceholder}
            value={values.details}
            onChange={(e) => setField("details", e.target.value)}
            onBlur={() => blur("details")}
            error={errors.details}
          />

          <div className="space-y-6">
            <ConsentField
              name="consent"
              label={form.consent}
              checked={values.consent}
              onChange={(v) => setField("consent", v)}
              error={errors.consent}
            />
            <FormAlert form={form} show={hasErrors && status === "idle"} kind="invalid" />
            <FormAlert form={form} show={status === "error"} kind={failure} />
            <SubmitButton label={form.submitQuote} sending={form.sending} busy={status === "submitting"} />
          </div>
        </form>
      )}
    </AnimatePresence>
  );
}
