"use client";

import { AnimatePresence, m } from "framer-motion";
import { useEffect, useRef } from "react";
import type { Dictionary } from "@/content";
import { site } from "@/content/site";
import { ease } from "../motion/Reveal";
import { AlertCircle, Check } from "../ui/icons";

type FormDict = Dictionary["form"];

export function SuccessPanel({ form, onReset }: { form: FormDict; onReset: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => ref.current?.focus(), []);

  return (
    <m.div
      ref={ref}
      tabIndex={-1}
      role="status"
      className="flex flex-col items-center rounded-[1.25rem] border border-line bg-ivory px-6 py-16 text-center outline-none md:px-12"
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease }}
    >
      <m.span
        className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-success text-ivory"
        initial={{ scale: 0, rotate: -30 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.15 }}
      >
        <Check size={30} />
      </m.span>
      <h3 className="display mt-6 text-4xl">{form.successTitle}</h3>
      <p className="mt-3 max-w-md text-stone">{form.successText}</p>
      <button
        type="button"
        onClick={onReset}
        className="mt-8 inline-flex min-h-11 cursor-pointer items-center border-b border-bordo/40 text-sm font-semibold tracking-[0.14em] text-bordo uppercase hover:border-bordo"
      >
        {form.sendAnother}
      </button>
    </m.div>
  );
}

/** Error summary (validation) or delivery failure banner, announced to screen readers. */
export function FormAlert({ form, show, kind }: { form: FormDict; show: boolean; kind: "invalid" | "failed" | "rateLimited" }) {
  return (
    <AnimatePresence initial={false}>
      {show && (
        <m.div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-danger/30 bg-danger/5 p-4 text-sm text-danger"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.25 }}
        >
          <AlertCircle size={18} className="mt-0.5 shrink-0" />
          {kind === "invalid" ? (
            <p>{form.fixErrors}</p>
          ) : kind === "rateLimited" ? (
            <p>
              <strong className="block font-semibold">{form.rateLimitTitle}</strong>
              {form.rateLimitText}
            </p>
          ) : (
            <p>
              <strong className="block font-semibold">{form.errorTitle}</strong>
              {form.errorText}{" "}
              <a href={`tel:${site.phoneE164}`} className="font-semibold underline">
                {site.phoneDisplay}
              </a>
            </p>
          )}
        </m.div>
      )}
    </AnimatePresence>
  );
}

export function SubmitButton({ label, sending, busy }: { label: string; sending: string; busy: boolean }) {
  return (
    <m.button
      type="submit"
      disabled={busy}
      aria-busy={busy}
      whileHover={busy ? undefined : { y: -2 }}
      whileTap={busy ? undefined : { scale: 0.98 }}
      className="inline-flex min-h-13 w-full cursor-pointer items-center justify-center gap-3 rounded-full bg-bordo px-8 text-sm font-semibold tracking-[0.16em] text-ivory uppercase transition-colors hover:bg-bordo-deep disabled:cursor-wait disabled:opacity-80 sm:w-auto"
    >
      {busy && (
        <m.span
          className="h-4 w-4 rounded-full border-2 border-ivory/40 border-t-ivory"
          animate={{ rotate: 360 }}
          transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
          aria-hidden="true"
        />
      )}
      {busy ? sending : label}
    </m.button>
  );
}
