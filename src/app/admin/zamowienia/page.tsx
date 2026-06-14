import Link from "next/link";
import clsx from "clsx";
import { createClient } from "@/lib/supabase/server";
import type { Order, OrderStatus } from "@/types/database";
import { formatPrice, formatDate } from "@/lib/utils";
import { ORDER_STATUS_BADGE_CLASSES, ORDER_STATUS_LABELS, ORDER_STATUS_OPTIONS } from "@/lib/orders";

export const dynamic = "force-dynamic";

async function getOrders(status?: string): Promise<Order[]> {
  const supabase = createClient();
  let query = supabase.from("orders").select("*").order("created_at", { ascending: false });

  if (status && ORDER_STATUS_OPTIONS.includes(status as OrderStatus)) {
    query = query.eq("status", status as OrderStatus);
  }

  const { data, error } = await query;
  if (error) return [];
  return (data ?? []) as unknown as Order[];
}

export default async function AdminOrdersPage({
  searchParams,
}: {
  searchParams: { status?: string };
}) {
  const activeStatus = searchParams.status;
  const orders = await getOrders(activeStatus);

  return (
    <div>
      <h1 className="font-display text-3xl text-foreground">Zamówienia</h1>

      <div className="mt-6 flex flex-wrap gap-2">
        <Link
          href="/admin/zamowienia"
          className={clsx(
            "rounded-full border px-4 py-1.5 text-xs font-medium transition-all duration-200",
            !activeStatus
              ? "border-accent bg-accent text-white"
              : "border-border text-foreground/70 hover:border-accent"
          )}
        >
          Wszystkie
        </Link>
        {ORDER_STATUS_OPTIONS.map((status) => (
          <Link
            key={status}
            href={`/admin/zamowienia?status=${status}`}
            className={clsx(
              "rounded-full border px-4 py-1.5 text-xs font-medium transition-all duration-200",
              activeStatus === status
                ? "border-accent bg-accent text-white"
                : "border-border text-foreground/70 hover:border-accent"
            )}
          >
            {ORDER_STATUS_LABELS[status]}
          </Link>
        ))}
      </div>

      <div className="mt-6 overflow-x-auto rounded-lg border border-border">
        <table className="w-full text-left text-sm">
          <thead className="bg-accent-light text-xs uppercase text-foreground/60">
            <tr>
              <th className="px-4 py-3">Numer</th>
              <th className="px-4 py-3">Klient</th>
              <th className="px-4 py-3">Data</th>
              <th className="px-4 py-3">Wartość</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {orders.map((order) => (
              <tr key={order.id} className="transition-colors duration-200 hover:bg-accent-light/40">
                <td className="px-4 py-3">
                  <Link href={`/admin/zamowienia/${order.id}`} className="font-medium text-accent">
                    {order.order_number}
                  </Link>
                </td>
                <td className="px-4 py-3">{order.customer_name}</td>
                <td className="px-4 py-3 text-foreground/60">{formatDate(order.created_at)}</td>
                <td className="px-4 py-3">{formatPrice(order.total)}</td>
                <td className="px-4 py-3">
                  <span
                    className={clsx(
                      "inline-block rounded-full px-3 py-1 text-xs font-medium",
                      ORDER_STATUS_BADGE_CLASSES[order.status]
                    )}
                  >
                    {ORDER_STATUS_LABELS[order.status]}
                  </span>
                </td>
              </tr>
            ))}
            {orders.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-foreground/60">
                  Brak zamówień.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
