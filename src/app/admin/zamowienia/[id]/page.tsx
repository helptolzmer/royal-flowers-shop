import { notFound } from "next/navigation";
import Link from "next/link";
import clsx from "clsx";
import { createClient } from "@/lib/supabase/server";
import type { Order } from "@/types/database";
import { formatPrice, formatDate } from "@/lib/utils";
import { DELIVERY_LABELS, formatDeliveryAddress } from "@/lib/delivery";
import { ORDER_STATUS_BADGE_CLASSES, ORDER_STATUS_LABELS } from "@/lib/orders";
import { OrderStatusForm } from "@/components/admin/OrderStatusForm";

export const dynamic = "force-dynamic";

async function getOrder(id: string): Promise<Order | null> {
  const supabase = createClient();
  const { data, error } = await supabase.from("orders").select("*").eq("id", id).single();
  if (error) return null;
  return data as unknown as Order;
}

export default async function AdminOrderDetailPage({ params }: { params: { id: string } }) {
  const order = await getOrder(params.id);
  if (!order) notFound();

  return (
    <div>
      <Link href="/admin/zamowienia" className="text-sm text-accent">
        ← Wszystkie zamówienia
      </Link>

      <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-3xl text-foreground">{order.order_number}</h1>
        <span
          className={clsx(
            "inline-block rounded-full px-3 py-1 text-xs font-medium",
            ORDER_STATUS_BADGE_CLASSES[order.status]
          )}
        >
          {ORDER_STATUS_LABELS[order.status]}
        </span>
      </div>
      <p className="mt-1 text-sm text-foreground/60">Złożone: {formatDate(order.created_at)}</p>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_320px]">
        <div className="space-y-8">
          <section>
            <h2 className="font-display text-lg text-foreground">Dane klienta</h2>
            <dl className="mt-3 space-y-1 text-sm">
              <div className="flex gap-2">
                <dt className="w-32 text-foreground/60">Imię i nazwisko</dt>
                <dd>{order.customer_name}</dd>
              </div>
              <div className="flex gap-2">
                <dt className="w-32 text-foreground/60">E-mail</dt>
                <dd>{order.customer_email}</dd>
              </div>
              <div className="flex gap-2">
                <dt className="w-32 text-foreground/60">Telefon</dt>
                <dd>{order.customer_phone}</dd>
              </div>
            </dl>
          </section>

          <section>
            <h2 className="font-display text-lg text-foreground">Dostawa</h2>
            <dl className="mt-3 space-y-1 text-sm">
              <div className="flex gap-2">
                <dt className="w-32 text-foreground/60">Metoda</dt>
                <dd>{DELIVERY_LABELS[order.delivery_method]}</dd>
              </div>
              <div className="flex gap-2">
                <dt className="w-32 text-foreground/60">Adres</dt>
                <dd>{formatDeliveryAddress(order.delivery_method, order.delivery_address)}</dd>
              </div>
              {order.tracking_number && (
                <div className="flex gap-2">
                  <dt className="w-32 text-foreground/60">Numer przesyłki</dt>
                  <dd>{order.tracking_number}</dd>
                </div>
              )}
            </dl>
          </section>

          <section>
            <h2 className="font-display text-lg text-foreground">Produkty</h2>
            <div className="mt-3 overflow-x-auto rounded-lg border border-border">
              <table className="w-full text-left text-sm">
                <thead className="bg-accent-light text-xs uppercase text-foreground/60">
                  <tr>
                    <th className="px-4 py-2">Produkt</th>
                    <th className="px-4 py-2">Ilość</th>
                    <th className="px-4 py-2">Cena</th>
                    <th className="px-4 py-2">Suma</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {order.items.map((item, index) => (
                    <tr key={`${item.product_id}-${index}`}>
                      <td className="px-4 py-2">{item.name}</td>
                      <td className="px-4 py-2">{item.quantity}</td>
                      <td className="px-4 py-2">{formatPrice(item.price)}</td>
                      <td className="px-4 py-2">{formatPrice(item.price * item.quantity)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <dl className="mt-3 space-y-1 text-sm">
              <div className="flex justify-between">
                <dt className="text-foreground/60">Wartość produktów</dt>
                <dd>{formatPrice(order.subtotal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-foreground/60">Dostawa</dt>
                <dd>{order.delivery_cost === 0 ? "Bezpłatnie" : formatPrice(order.delivery_cost)}</dd>
              </div>
              <div className="flex justify-between font-medium text-foreground">
                <dt>Razem</dt>
                <dd>{formatPrice(order.total)}</dd>
              </div>
            </dl>
          </section>

          {order.notes && (
            <section>
              <h2 className="font-display text-lg text-foreground">Uwagi</h2>
              <p className="mt-2 whitespace-pre-line text-sm text-foreground/80">{order.notes}</p>
            </section>
          )}
        </div>

        <div>
          <OrderStatusForm order={order} />
        </div>
      </div>
    </div>
  );
}
