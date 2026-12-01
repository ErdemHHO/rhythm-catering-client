import type { Locale } from "@/lib/i18n";
import { menusEn } from "./en";
import { menusTr } from "./tr";
import type { Menu } from "./types";

const menus: Record<Locale, Menu[]> = { tr: menusTr, en: menusEn };

export const getMenus = (locale: Locale): Menu[] => menus[locale];
export type { Menu, MenuItem, MenuSection } from "./types";
