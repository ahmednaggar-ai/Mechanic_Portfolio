import type { StaticImageData } from "next/image";
import brakeSuspension from "../../public/images/brake-suspension.jpg";
import hero from "../../public/images/hero.jpg";
import motorcycle from "../../public/images/motorcycle.jpg";
import oilChange from "../../public/images/oil-change.jpg";
import partsTools from "../../public/images/parts-tools.jpg";
import serviceCenter from "../../public/images/service-center.jpg";
import toolbox from "../../public/images/toolbox.jpg";
import workshop from "../../public/images/workshop.jpg";

/**
 * Stock photography, all free under the Unsplash License
 * (https://unsplash.com/license). Credits are shown in the footer.
 */
export const photos = {
  hero,
  workshop,
  serviceCenter,
  brakeSuspension,
  partsTools,
  motorcycle,
  oilChange,
  toolbox,
} satisfies Record<string, StaticImageData>;

export type PhotoKey = keyof typeof photos;

export const photoCredits: { name: string; url: string }[] = [
  { name: "Dextar Studio", url: "https://unsplash.com/photos/XP8o9_Arwqg" },
  { name: "Mustafa Sheikhmouss", url: "https://unsplash.com/photos/JrC5BK-kWYE" },
  { name: "Tahamie Farooqui", url: "https://unsplash.com/photos/K5624F8cipE" },
  { name: "Erik Mclean", url: "https://unsplash.com/photos/vJViWkq-klU" },
  { name: "Nina Mercado", url: "https://unsplash.com/photos/e9YFrEBWit8" },
  { name: "Mufid Majnun", url: "https://unsplash.com/photos/v4aNBdn_gAU" },
  { name: "Tim Mossholder", url: "https://unsplash.com/photos/V37iTrYZz2E" },
  { name: "Isabela Kronemberger", url: "https://unsplash.com/photos/OegFhZfw6Ok" },
];
