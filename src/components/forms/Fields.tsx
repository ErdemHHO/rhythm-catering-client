"use client";

import { AnimatePresence, m } from "framer-motion";
import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";
import { AlertCircle, Check } from "../ui/icons";

const control =
  "peer block w-full rounded-xl border bg-ivory px-4 text-base text-ink placeholder:text-stone/60 transition-[border-color,box-shadow] duration-200 focus:outline-none focus-visible:outline-none focus:ring-4";
const ok = "border-line hover:border-stone/50 focus:border-bordo focus:ring-bordo/15";
const bad = "border-danger focus:border-danger focus:ring-danger/15";

type Common = { name: string; label: string; error?: string; required?: boolean; requiredLabel: string; hint?: string };

function Label({ htmlFor, label, required, requiredLabel }: { htmlFor: string; label: string; required?: boolean; requiredLabel: string }) {
  return (
    <label htmlFor={htmlFor} className="mb-2 flex items-baseline gap-1 text-sm font-semibold text-ink">
      {label}
      {required && (
        <span className="text-bordo">
          <span aria-hidden="true">*</span>
          <span className="sr-only"> ({requiredLabel})</span>
        </span>
      )}
    </label>
  );
}

export function FieldError({ id, message }: { id: string; message?: string }) {
  return (
    <AnimatePresence initial={false}>
      {message && (
        <m.p
          id={id}
          className="mt-2 flex items-start gap-2 text-sm text-danger"
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.2 }}
        >
          <AlertCircle size={16} className="mt-0.5 shrink-0" />
          {message}
        </m.p>
      )}
    </AnimatePresence>
  );
}

function describedBy(name: string, error?: string, hint?: string) {
  return [hint && `${name}-hint`, error && `${name}-error`].filter(Boolean).join(" ") || undefined;
}

export function TextField({
  name,
  label,
  error,
  required,
  requiredLabel,
  hint,
  className = "",
  ...input
}: Common & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className={className}>
      <Label htmlFor={name} label={label} required={required} requiredLabel={requiredLabel} />
      <input
        id={name}
        name={name}
        aria-required={required || undefined}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(name, error, hint)}
        className={`${control} h-13 ${error ? bad : ok}`}
        {...input}
      />
      {hint && (
        <p id={`${name}-hint`} className="mt-2 text-xs text-stone">
          {hint}
        </p>
      )}
      <FieldError id={`${name}-error`} message={error} />
    </div>
  );
}

export function TextArea({
  name,
  label,
  error,
  required,
  requiredLabel,
  hint,
  className = "",
  ...input
}: Common & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <div className={className}>
      <Label htmlFor={name} label={label} required={required} requiredLabel={requiredLabel} />
      <textarea
        id={name}
        name={name}
        rows={5}
        aria-required={required || undefined}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(name, error, hint)}
        className={`${control} resize-y py-3 ${error ? bad : ok}`}
        {...input}
      />
      <FieldError id={`${name}-error`} message={error} />
    </div>
  );
}

export function SelectField({
  name,
  label,
  error,
  required,
  requiredLabel,
  className = "",
  children,
  ...input
}: Common & SelectHTMLAttributes<HTMLSelectElement> & { children: ReactNode }) {
  return (
    <div className={className}>
      <Label htmlFor={name} label={label} required={required} requiredLabel={requiredLabel} />
      <div className="relative">
        <select
          id={name}
          name={name}
          aria-required={required || undefined}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(name, error)}
          className={`${control} h-13 cursor-pointer appearance-none pr-10 ${error ? bad : ok}`}
          {...input}
        >
          {children}
        </select>
        <svg viewBox="0 0 24 24" className="pointer-events-none absolute top-1/2 right-4 h-4 w-4 -translate-y-1/2 text-stone" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </div>
      <FieldError id={`${name}-error`} message={error} />
    </div>
  );
}

export function ConsentField({
  name,
  label,
  checked,
  onChange,
  error,
}: {
  name: string;
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
  error?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-stone">
        <span className="relative mt-0.5 inline-flex h-5 w-5 shrink-0">
          <input
            id={name}
            name={name}
            type="checkbox"
            checked={checked}
            onChange={(e) => onChange(e.target.checked)}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? `${name}-error` : undefined}
            aria-required
            className={`peer h-5 w-5 cursor-pointer appearance-none rounded-md border bg-ivory transition-colors checked:border-bordo checked:bg-bordo focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bordo ${error ? "border-danger" : "border-stone/50"}`}
          />
          <Check size={14} className="pointer-events-none absolute inset-0 m-auto text-ivory opacity-0 peer-checked:opacity-100" />
        </span>
        <span>{label}</span>
      </label>
      <FieldError id={`${name}-error`} message={error} />
    </div>
  );
}

/** Multi-select chips rendered as a fieldset of checkboxes. */
export function ChipGroup({
  legend,
  hint,
  options,
  selected,
  onToggle,
}: {
  legend: string;
  hint: string;
  options: { value: string; label: string }[];
  selected: string[];
  onToggle: (value: string) => void;
}) {
  return (
    <fieldset>
      <legend className="mb-1 text-sm font-semibold text-ink">{legend}</legend>
      <p className="mb-3 text-xs text-stone">{hint}</p>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => {
          const on = selected.includes(o.value);
          return (
            <label
              key={o.value}
              className={`relative inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border px-4 text-sm transition-colors duration-200 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-bordo ${
                on ? "border-bordo bg-bordo text-ivory" : "border-line bg-ivory text-ink hover:border-bordo/50"
              }`}
            >
              <input
                type="checkbox"
                name="services"
                value={o.value}
                checked={on}
                onChange={() => onToggle(o.value)}
                className="sr-only"
              />
              {on && <Check size={14} />}
              {o.label}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

/** Hidden honeypot field to filter naive spam bots. */
export function Honeypot() {
  return (
    <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
      <label htmlFor="website">Website</label>
      <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
    </div>
  );
}
