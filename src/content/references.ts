import type { StaticImageData } from "next/image";
import ref3e from "@/assets/references/3e.png";
import refDesSo from "@/assets/references/des-so.png";
import refEmpireEvent from "@/assets/references/empire-event.png";
import refEmpotek from "@/assets/references/empotek.png";
import refErinoz from "@/assets/references/erinoz.png";
import refFavoriGrup from "@/assets/references/favori-grup.png";
import refFkk from "@/assets/references/fkk.png";
import refHizYayinlari from "@/assets/references/hiz-yayinlari.png";
import refJas from "@/assets/references/jas-lider-dis.png";
import refKimteks from "@/assets/references/kimteks.png";
import refMatch from "@/assets/references/match.png";
import refMirbey from "@/assets/references/mirbey-plastik.png";
import refPetronan from "@/assets/references/petronan.png";
import refPlastay from "@/assets/references/plastay.png";
import refProtec from "@/assets/references/protec.png";
import refRutec from "@/assets/references/rutec.png";
import refSarayHali from "@/assets/references/saray-hali.png";

/** Client references shown as a logo wall (from the Rhythm Group brochure). */
export type Reference = { name: string; logo?: StaticImageData };

export const references: Reference[] = [
  { name: "FKK", logo: refFkk },
  { name: "Rutec", logo: refRutec },
  { name: "Kimteks Kimya", logo: refKimteks },
  { name: "Empotek", logo: refEmpotek },
  { name: "Erinöz Mobilya", logo: refErinoz },
  { name: "3E", logo: ref3e },
  { name: "Plastay Kimya", logo: refPlastay },
  { name: "Hız Yayınları", logo: refHizYayinlari },
  { name: "Saray Halı", logo: refSarayHali },
  { name: "Match Masterbatch", logo: refMatch },
  { name: "Favori Grup", logo: refFavoriGrup },
  { name: "Empire Event", logo: refEmpireEvent },
  { name: "Mirbey Plastik", logo: refMirbey },
  { name: "JAS Lider Diş", logo: refJas },
  { name: "Petronan", logo: refPetronan },
  { name: "Protec", logo: refProtec },
  { name: "des-so architecture", logo: refDesSo },
  { name: "Kaap Mutfak" },
];
