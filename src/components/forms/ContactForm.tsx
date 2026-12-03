"use client";

import { AnimatePresence } from "framer-motion";
import { useMemo } from "react";
import type { Dictionary } from "@/content";
import type { Locale } from "@/lib/i18n";
import { contactSchema } from "@/lib/validation";
import { ConsentField, Honeypot, TextArea, TextField } from "./Fields";
import { FormAlert, SubmitButton, SuccessPanel } from "./FormFeedback";
import { useInquiryForm } from "./useInquiryForm";

const initial = { name: "", email: "", phone: "", subject: "", message: "", consent: false };

export function ContactForm({ form, locale }: { form: Dictionary["form"]; locale: Locale }) {
  const schema = useMemo(() => contactSchema(form.errors), [form.errors]);
  const { values, errors, status, failure, hasErrors, formRef, setField, blur, submit, reset } = useInquiryForm({ kind: "contact", locale, schema, initial });
  const req = form.required;

  return (
    <AnimatePresence mode="wait">
      {status === "success" ? (
        <SuccessPanel key="ok" form={form} onReset={reset} />
      ) : (
        <form key="form" ref={formRef} onSubmit={submit} noValidate className="relative space-y-6">
          <Honeypot />
          <div className="grid gap-6 sm:grid-cols-2">
            <TextField
              name="name"
              label={form.name}
              required
              requiredLabel={req}
              autoComplete="name"
              value={values.name}
              onChange={(e) => setField("name", e.target.value)}
              onBlur={() => blur("name")}
              error={errors.name}
            />
            <TextField
              name="email"
              type="email"
              inputMode="email"
              label={form.email}
              required
              requiredLabel={req}
              autoComplete="email"
              value={values.email}
              onChange={(e) => setField("email", e.target.value)}
              onBlur={() => blur("email")}
              error={errors.email}
            />
            <TextField
              name="phone"
              type="tel"
              inputMode="tel"
              label={form.phone}
              requiredLabel={req}
              autoComplete="tel"
              value={values.phone}
              onChange={(e) => setField("phone", e.target.value)}
              onBlur={() => blur("phone")}
              error={errors.phone}
            />
            <TextField
              name="subject"
              label={form.subject}
              required
              requiredLabel={req}
              value={values.subject}
              onChange={(e) => setField("subject", e.target.value)}
              onBlur={() => blur("subject")}
              error={errors.subject}
            />
          </div>
          <TextArea
            name="message"
            label={form.message}
            required
            requiredLabel={req}
            placeholder={form.messagePlaceholder}
            value={values.message}
            onChange={(e) => setField("message", e.target.value)}
            onBlur={() => blur("message")}
            error={errors.message}
          />
          <ConsentField
            name="consent"
            label={form.consent}
            checked={values.consent}
            onChange={(v) => setField("consent", v)}
            error={errors.consent}
          />
          <FormAlert form={form} show={hasErrors && status === "idle"} kind="invalid" />
          <FormAlert form={form} show={status === "error"} kind={failure} />
          <SubmitButton label={form.submit} sending={form.sending} busy={status === "submitting"} />
        </form>
      )}
    </AnimatePresence>
  );
}
