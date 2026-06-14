import Link from "next/link";
import { formatPrice } from "@/lib/utils";

export function CartSummary({
  subtotal,
  deliveryCost,
  deliveryLabel,
  total,
  showCheckoutButton = false,
}: {
  subtotal: number;
  deliveryCost?: number;
  deliveryLabel?: string;
  total?: number;
  showCheckoutButton?: boolean;
}) {
  return (
    <div className="rounded-lg border border-border p-6">
      <h2 className="font-display text-xl text-foreground">Podsumowanie</h2>
      <div className="mt-4 space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-foreground/70">Produkty</span>
          <span>{formatPrice(subtotal)}</span>
        </div>
        {deliveryCost !== undefined && (
          <div className="flex justify-between">
            <span className="text-foreground/70">
              Dostawa{deliveryLabel ? ` (${deliveryLabel})` : ""}
            </span>
            <span>{formatPrice(deliveryCost)}</span>
          </div>
        )}
        <div className="flex justify-between border-t border-border pt-2 text-base font-medium text-foreground">
          <span>Razem</span>
          <span>{formatPrice(total ?? subtotal + (deliveryCost ?? 0))}</span>
        </div>
      </div>

      {showCheckoutButton && (
        <Link
          href="/zamowienie"
          className="mt-6 block rounded-full bg-accent px-8 py-3 text-center text-sm font-medium text-white transition-all duration-200 hover:bg-accent/90"
        >
          Przejdź do zamówienia
        </Link>
      )}
    </div>
  );
}
