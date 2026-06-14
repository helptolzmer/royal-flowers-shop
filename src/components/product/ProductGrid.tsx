import { ProductCard } from "@/components/product/ProductCard";
import type { Product } from "@/types/database";

export function ProductGrid({
  products,
  emptyMessage = "Brak produktów do wyświetlenia.",
}: {
  products: Product[];
  emptyMessage?: string;
}) {
  if (products.length === 0) {
    return <p className="text-sm text-foreground/60">{emptyMessage}</p>;
  }

  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
