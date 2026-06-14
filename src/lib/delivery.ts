import type { CartItem } from "@/context/CartContext";
import type { DeliveryMethod } from "@/types/database";

export const DELIVERY_PRICES: Record<DeliveryMethod, number> = {
  inpost: Number(process.env.NEXT_PUBLIC_DELIVERY_INPOST_PRICE ?? "14.99"),
  dpd: Number(process.env.NEXT_PUBLIC_DELIVERY_DPD_PRICE ?? "19.99"),
  dhl: Number(process.env.NEXT_PUBLIC_DELIVERY_DHL_PRICE ?? "22.99"),
  personal: 0,
};

export const DELIVERY_LABELS: Record<DeliveryMethod, string> = {
  inpost: "InPost Paczkomat",
  dpd: "DPD",
  dhl: "DHL",
  personal: "Odbiór osobisty",
};

/**
 * Jeśli w koszyku znajduje się produkt o size_class "large", InPost nie jest
 * dostępny (zbyt duże gabaryty na paczkomat) - dostępne są tylko DPD/DHL i odbiór osobisty.
 * W przeciwnym razie dostępne są InPost i odbiór osobisty.
 */
export function getAvailableDeliveryMethods(items: CartItem[]): DeliveryMethod[] {
  const hasLarge = items.some((item) => item.size_class === "large");
  if (hasLarge) {
    return ["dpd", "dhl", "personal"];
  }
  return ["inpost", "personal"];
}
