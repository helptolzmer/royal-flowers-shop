import type { SizeClass } from "@/types/database";

export const SHOP_NAME = "Royal Flowers";
export const SHOP_ADDRESS = "ul. Jana Długosza 27, Nowy Sącz";
export const SHOP_NIP = "7342527300";

export const CATEGORIES: { slug: string; name: string; size_class: SizeClass }[] = [
  { slug: "bukiety", name: "Bukiety", size_class: "small" },
  { slug: "flowerbox", name: "Flowerbox", size_class: "small" },
  { slug: "wiazanki", name: "Wiązanki okolicznościowe", size_class: "small" },
  { slug: "dekoracje", name: "Dekoracje", size_class: "small" },
  { slug: "ozdobki", name: "Ozdobki i akcesoria", size_class: "small" },
  { slug: "donnice", name: "Donice i osłonki", size_class: "large" },
  { slug: "kwiaty-duze", name: "Duże kwiaty doniczkowe", size_class: "large" },
  { slug: "wienze", name: "Wieńce", size_class: "large" },
];
