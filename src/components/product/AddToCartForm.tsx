"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";
import type { Product } from "@/types/database";

export function AddToCartForm({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const outOfStock = product.stock <= 0;

  const handleAdd = () => {
    addItem(
      {
        productId: product.id,
        slug: product.slug,
        name: product.name,
        price: product.price,
        image: product.images?.[0] ?? null,
        size_class: product.size_class,
      },
      quantity
    );
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
      <div className="flex items-center rounded-full border border-border">
        <button
          type="button"
          onClick={() => setQuantity((q) => Math.max(1, q - 1))}
          className="flex h-12 w-12 items-center justify-center text-lg transition-all duration-200 hover:text-accent"
          aria-label="Zmniejsz ilość"
        >
          −
        </button>
        <span className="w-10 text-center text-sm">{quantity}</span>
        <button
          type="button"
          onClick={() => setQuantity((q) => q + 1)}
          className="flex h-12 w-12 items-center justify-center text-lg transition-all duration-200 hover:text-accent"
          aria-label="Zwiększ ilość"
        >
          +
        </button>
      </div>
      <button
        type="button"
        onClick={handleAdd}
        disabled={outOfStock}
        className="flex-1 rounded-full bg-accent px-8 py-3 text-sm font-medium text-white transition-all duration-200 hover:bg-accent/90 disabled:cursor-not-allowed disabled:bg-foreground/30 sm:flex-initial"
      >
        {outOfStock ? "Niedostępny" : added ? "Dodano do koszyka ✓" : "Dodaj do koszyka"}
      </button>
    </div>
  );
}
