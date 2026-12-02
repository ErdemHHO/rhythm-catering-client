import bar from "@/assets/photos/bar.jpg";
import bowl from "@/assets/photos/bowl.jpg";
import brandedCups from "@/assets/photos/brandedCups.jpg";
import brandedDessert from "@/assets/photos/brandedDessert.jpg";
import breakfast from "@/assets/photos/breakfast.jpg";
import buffet from "@/assets/photos/buffet.jpg";
import canapeTiers from "@/assets/photos/canapeTiers.jpg";
import chafingDish from "@/assets/photos/chafingDish.jpg";
import charcuterie from "@/assets/photos/charcuterie.jpg";
import cocktails from "@/assets/photos/cocktails.jpg";
import coffee from "@/assets/photos/coffee.jpg";
import coolLime from "@/assets/photos/coolLime.jpg";
import corporateEvent from "@/assets/photos/corporateEvent.jpg";
import dessertCups from "@/assets/photos/dessertCups.jpg";
import dessertStands from "@/assets/photos/dessertStands.jpg";
import fairFingerFood from "@/assets/photos/fairFingerFood.jpg";
import festivalSpread from "@/assets/photos/festivalSpread.jpg";
import holidayBuffet from "@/assets/photos/holidayBuffet.jpg";
import hero from "@/assets/photos/hero.jpg";
import hostess from "@/assets/photos/hostess.jpg";
import logistics from "@/assets/photos/logistics.jpg";
import saladBowls from "@/assets/photos/saladBowls.jpg";
import sandwichRolls from "@/assets/photos/sandwichRolls.jpg";
import sarmaPlatter from "@/assets/photos/sarmaPlatter.jpg";
import serviceTeam from "@/assets/photos/serviceTeam.jpg";
import staffPlate from "@/assets/photos/staffPlate.jpg";
import tieredDisplay from "@/assets/photos/tieredDisplay.jpg";

/**
 * Photography from Rhythm Catering's own events and fair stands. Static
 * imports give next/image intrinsic sizes and blur placeholders.
 */
export const photos = {
  bar,
  bowl,
  brandedCups,
  brandedDessert,
  breakfast,
  buffet,
  canapeTiers,
  chafingDish,
  charcuterie,
  cocktails,
  coffee,
  coolLime,
  corporateEvent,
  dessertCups,
  dessertStands,
  fairFingerFood,
  festivalSpread,
  hero,
  holidayBuffet,
  hostess,
  logistics,
  saladBowls,
  sandwichRolls,
  sarmaPlatter,
  serviceTeam,
  staffPlate,
  tieredDisplay,
} as const;

export type PhotoKey = keyof typeof photos;
