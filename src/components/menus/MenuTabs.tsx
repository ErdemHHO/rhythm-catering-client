"use client";

import type { Menu } from "@/content/menus";
import { MenuPanel } from "./MenuPanel";
import { MenuTabList } from "./MenuTabList";
import { useMenuSelection } from "./useMenuSelection";

/** Composes the menu tab list and panels around the URL-synced selection. */
export function MenuTabs({ menus, label }: { menus: Menu[]; label: string }) {
  const { activeId, select } = useMenuSelection(menus.map((menu) => menu.id));

  return (
    <div>
      <MenuTabList tabs={menus} activeId={activeId} label={label} onSelect={select} />
      {menus.map((menu) => (
        <MenuPanel key={menu.id} menu={menu} active={menu.id === activeId} />
      ))}
    </div>
  );
}
