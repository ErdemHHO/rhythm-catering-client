import type { PhotoKey } from "../photos";

/** Shape of a trade fair menu (source: "Rhythm Catering Fuar Menüsü"). */
export type MenuItem = { name: string; note?: string };
export type MenuSection = { title: string; items: MenuItem[] };
export type Menu = {
  id: string;
  name: string;
  tagline: string;
  photo: PhotoKey;
  photoAlt: string;
  sections: MenuSection[];
  footnote?: string;
};
