"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { CartSummary } from "@/components/cart/CartSummary";
import { formatPrice } from "@/lib/utils";

export default function CartPage() {
  const { items, updateQuantity, removeItem, subtotal } = useCart();

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6 lg:px-8">
        <h1 className="font-display text-3xl text-foreground">Koszyk jest pusty</h1>
        <p className="mt-3 text-foreground/60">
          Dodaj produkty z naszego sklepu, aby kontynuować.
        </p>
        <Link
          href="/sklep"
          className="mt-6 inline-block rounded-full bg-accent px-8 py-3 text-sm font-medium text-white transition-all duration-200 hover:bg-accent/90"
        >
          Przejdź do sklepu
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="font-display text-3xl text-foreground">Koszyk</h1>

      <div className="mt-8 grid grid-cols-1 gap-12 lg:grid-cols-[1fr_360px]">
        <ul className="divide-y divide-border">
          {items.map((item) => (
            <li key={item.productId} className="flex gap-4 py-6">
              <div className="relative aspect-[4/3] w-28 shrink-0 overflow-hidden rounded-lg bg-accent-light sm:w-36">
                {item.image && (
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="160px"
                    className="object-cover"
                  />
                )}
              </div>
              <div className="flex flex-1 flex-col justify-between">
                <div>
                  <Link
                    href={`/produkt/${item.slug}`}
                    className="font-display text-lg text-foreground transition-all duration-200 hover:text-accent"
                  >
                    {item.name}
                  </Link>
                  <p className="mt-1 text-sm text-foreground/60">{formatPrice(item.price)}</p>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center rounded-full border border-border">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                      className="flex h-9 w-9 items-center justify-center transition-all duration-200 hover:text-accent"
                      aria-label="Zmniejsz ilość"
                    >
                      −
                    </button>
                    <span className="w-8 text-center text-sm">{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                      className="flex h-9 w-9 items-center justify-center transition-all duration-200 hover:text-accent"
                      aria-label="Zwiększ ilość"
                    >
                      +
                    </button>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-medium text-foreground">
                      {formatPrice(item.price * item.quantity)}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeItem(item.productId)}
                      className="text-sm text-foreground/40 transition-all duration-200 hover:text-red-600"
                      aria-label="Usuń produkt"
                    >
                      Usuń
                    </button>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <div>
          <CartSummary subtotal={subtotal} showCheckoutButton />
        </div>
      </div>
    </div>
  );
}
