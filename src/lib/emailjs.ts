import emailjs from "@emailjs/browser";
import type { OrderRow } from "@/types/database";
import { DELIVERY_LABELS } from "@/lib/delivery";
import { SHOP_ADDRESS } from "@/lib/constants";
import { formatPrice } from "@/lib/utils";

const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
const TEMPLATE_OWNER = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_OWNER;
const TEMPLATE_CUSTOMER = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_CUSTOMER;
const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

function formatDeliveryAddress(order: OrderRow): string {
  const address = order.delivery_address;
  switch (order.delivery_method) {
    case "inpost":
      return `Paczkomat: ${address?.paczkomat_id ?? "-"}`;
    case "dpd":
    case "dhl":
      return `${address?.street ?? ""}, ${address?.zip ?? ""} ${address?.city ?? ""}`;
    case "personal":
    default:
      return `Odbiór osobisty: ${SHOP_ADDRESS}`;
  }
}

function buildOrderParams(order: OrderRow) {
  const itemsText = order.items
    .map((item) => `${item.name} x${item.quantity} - ${formatPrice(item.price * item.quantity)}`)
    .join("\n");

  return {
    order_number: order.order_number,
    customer_name: order.customer_name,
    customer_email: order.customer_email,
    customer_phone: order.customer_phone,
    delivery_method: DELIVERY_LABELS[order.delivery_method],
    delivery_address: formatDeliveryAddress(order),
    items_text: itemsText,
    subtotal: formatPrice(order.subtotal),
    delivery_cost: formatPrice(order.delivery_cost),
    total: formatPrice(order.total),
    notes: order.notes ?? "-",
    status: order.status,
    tracking_number: order.tracking_number ?? "-",
  };
}

/**
 * Wysyła powiadomienie o nowym zamówieniu do właściciela oraz potwierdzenie do klienta.
 * Jeśli zmienne EmailJS nie są skonfigurowane, funkcja nic nie robi (nie blokuje checkoutu).
 */
export async function sendOrderEmails(order: OrderRow): Promise<void> {
  if (!SERVICE_ID || !PUBLIC_KEY) return;

  const params = buildOrderParams(order);
  const sends: Promise<unknown>[] = [];

  if (TEMPLATE_OWNER) {
    sends.push(emailjs.send(SERVICE_ID, TEMPLATE_OWNER, params, { publicKey: PUBLIC_KEY }));
  }
  if (TEMPLATE_CUSTOMER) {
    sends.push(emailjs.send(SERVICE_ID, TEMPLATE_CUSTOMER, params, { publicKey: PUBLIC_KEY }));
  }

  await Promise.allSettled(sends);
}

/**
 * Wysyła email do klienta o zmianie statusu zamówienia (np. wysyłka z numerem przesyłki).
 */
export async function sendStatusUpdateEmail(order: OrderRow): Promise<void> {
  if (!SERVICE_ID || !PUBLIC_KEY || !TEMPLATE_CUSTOMER) return;

  const params = buildOrderParams(order);
  await emailjs.send(SERVICE_ID, TEMPLATE_CUSTOMER, params, { publicKey: PUBLIC_KEY });
}
