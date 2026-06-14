import type { OrderStatus } from "@/types/database";

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  new: "Nowe",
  confirmed: "Potwierdzone",
  in_progress: "W realizacji",
  sent: "Wysłane",
  done: "Zrealizowane",
  cancelled: "Anulowane",
};

export const ORDER_STATUS_OPTIONS: OrderStatus[] = [
  "new",
  "confirmed",
  "in_progress",
  "sent",
  "done",
  "cancelled",
];

export const ORDER_STATUS_BADGE_CLASSES: Record<OrderStatus, string> = {
  new: "bg-accent-light text-accent",
  confirmed: "bg-blue-100 text-blue-700",
  in_progress: "bg-amber-100 text-amber-700",
  sent: "bg-purple-100 text-purple-700",
  done: "bg-green-100 text-green-700",
  cancelled: "bg-red-100 text-red-700",
};
