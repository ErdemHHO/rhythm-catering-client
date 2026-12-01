import type { Locale } from "@/lib/i18n";
import en from "./en";
import tr, { type Dictionary } from "./tr";

const dictionaries: Record<Locale, Dictionary> = { tr, en };

export const getDictionary = (locale: Locale): Dictionary => dictionaries[locale];
export type { Dictionary };
