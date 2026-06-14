import { CategorySidebar } from "@/components/product/CategorySidebar";
import { SortSelect } from "@/components/product/SortSelect";
import { ProductGrid } from "@/components/product/ProductGrid";
import { getActiveProducts, type ProductSort } from "@/lib/data/products";

export const dynamic = "force-dynamic";

export default async function ShopPage({
  searchParams,
}: {
  searchParams: { sortowanie?: string };
}) {
  const sort = (searchParams.sortowanie as ProductSort) ?? "newest";
  const products = await getActiveProducts({ sort });

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="font-display text-3xl text-foreground">Sklep</h1>

      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[240px_1fr]">
        <CategorySidebar />

        <div>
          <div className="mb-6 flex items-center justify-between">
            <p className="text-sm text-foreground/60">
              {products.length}{" "}
              {products.length === 1 ? "produkt" : "produktów"}
            </p>
            <SortSelect value={sort} />
          </div>

          <ProductGrid
            products={products}
            emptyMessage="Nie znaleziono produktów. Wróć tu wkrótce."
          />
        </div>
      </div>
    </div>
  );
}
