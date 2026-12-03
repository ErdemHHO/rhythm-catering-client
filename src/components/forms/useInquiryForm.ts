"use client";

import { useCallback, useRef, useState, type FormEvent } from "react";
import type { z } from "zod";
import type { Locale } from "@/lib/i18n";
import { fieldErrors } from "@/lib/validation";

export type Status = "idle" | "submitting" | "success" | "error";
/** Why the last submission failed: too many requests, or delivery/network failure. */
export type Failure = "rateLimited" | "failed";
type Values = Record<string, string | boolean | string[]>;

/**
 * Small form controller: validates on blur, re-validates touched fields as the
 * user types, focuses the first invalid field on submit and posts to the API.
 */
export function useInquiryForm<V extends Values>(opts: {
  kind: "contact" | "quote";
  locale: Locale;
  schema: z.ZodType;
  initial: V;
}) {
  const { kind, locale, schema, initial } = opts;
  const [values, setValues] = useState<V>(initial);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [failure, setFailure] = useState<Failure>("failed");
  const formRef = useRef<HTMLFormElement>(null);

  const validate = useCallback(
    (next: V) => {
      const result = schema.safeParse(next);
      return result.success ? {} : fieldErrors(result.error);
    },
    [schema],
  );

  /** Only surface errors for fields the visitor has already interacted with. */
  const visibleErrors = useCallback(
    (next: V, seen: Record<string, boolean>) => {
      const all = validate(next);
      return Object.fromEntries(Object.keys(seen).filter((k) => seen[k] && all[k]).map((k) => [k, all[k]]));
    },
    [validate],
  );

  const setField = useCallback(
    (name: keyof V & string, value: V[keyof V]) => {
      const next = { ...values, [name]: value } as V;
      setValues(next);
      if (touched[name]) setErrors(visibleErrors(next, touched));
      if (status === "error") setStatus("idle");
    },
    [values, touched, status, visibleErrors],
  );

  const blur = useCallback(
    (name: string) => {
      const seen = { ...touched, [name]: true };
      setTouched(seen);
      setErrors(visibleErrors(values, seen));
    },
    [touched, values, visibleErrors],
  );

  const submit = useCallback(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      const all = validate(values);
      setErrors(all);
      setTouched(Object.fromEntries(Object.keys(values).map((k) => [k, true])));

      const firstInvalid = Object.keys(values).find((k) => all[k]);
      if (firstInvalid) {
        formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
        return;
      }

      setStatus("submitting");
      try {
        const honeypot = new FormData(event.currentTarget).get("website");
        const res = await fetch("/api/inquiry", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ kind, locale, website: honeypot ?? "", ...values }),
        });
        if (!res.ok) {
          setFailure(res.status === 429 ? "rateLimited" : "failed");
          setStatus("error");
          return;
        }
        setStatus("success");
      } catch {
        setFailure("failed");
        setStatus("error");
      }
    },
    [kind, locale, validate, values],
  );

  const reset = useCallback(() => {
    setValues(initial);
    setErrors({});
    setTouched({});
    setStatus("idle");
  }, [initial]);

  const hasErrors = Object.values(errors).some(Boolean);

  return { values, errors, status, failure, hasErrors, formRef, setField, blur, submit, reset, setStatus };
}
