import banquet from "@/assets/photos/banquet.jpg";
import bowl from "@/assets/photos/bowl.jpg";
import brandActivation from "@/assets/photos/brandActivation.jpg";
import brownies from "@/assets/photos/brownies.jpg";
import buffet from "@/assets/photos/buffet.jpg";
import canapeTiers from "@/assets/photos/canapeTiers.jpg";
import charcuterie from "@/assets/photos/charcuterie.jpg";
import chef from "@/assets/photos/chef.jpg";
import cocktails from "@/assets/photos/cocktails.jpg";
import coffee from "@/assets/photos/coffee.jpg";
import concert from "@/assets/photos/concert.jpg";
import conference from "@/assets/photos/conference.jpg";
import coolLime from "@/assets/photos/coolLime.jpg";
import dessertWall from "@/assets/photos/dessertWall.jpg";
import fairFingerFood from "@/assets/photos/fairFingerFood.jpg";
import grill from "@/assets/photos/grill.jpg";
import hero from "@/assets/photos/hero.jpg";
import interior from "@/assets/photos/interior.jpg";
import plated from "@/assets/photos/plated.jpg";
import pour from "@/assets/photos/pour.jpg";
import rooftop from "@/assets/photos/rooftop.jpg";
import sarmaPlatter from "@/assets/photos/sarmaPlatter.jpg";
import serviceTeam from "@/assets/photos/serviceTeam.jpg";
import tableFlowers from "@/assets/photos/tableFlowers.jpg";
import tableSetting from "@/assets/photos/tableSetting.jpg";
import tent from "@/assets/photos/tent.jpg";
import terrace from "@/assets/photos/terrace.jpg";

/**
 * Photography: high-resolution editorial images for large visuals, plus the
 * best-quality shots from Rhythm Catering's own events (brochure). Static
 * imports give next/image intrinsic sizes and blur placeholders.
 */
export const photos = {
  banquet,
  bowl,
  brandActivation,
  brownies,
  buffet,
  canapeTiers,
  charcuterie,
  chef,
  cocktails,
  coffee,
  concert,
  conference,
  coolLime,
  dessertWall,
  fairFingerFood,
  grill,
  hero,
  interior,
  plated,
  pour,
  rooftop,
  sarmaPlatter,
  serviceTeam,
  tableFlowers,
  tableSetting,
  tent,
  terrace,
} as const;

export type PhotoKey = keyof typeof photos;
