import Link from "next/link";
import { notFound } from "next/navigation";
import { CategorySidebar } from "@/components/product/CategorySidebar";
import { SortSelect } from "@/components/product/SortSelect";
import { ProductGrid } from "@/components/product/ProductGrid";
import { getActiveProducts, type ProductSort } from "@/lib/data/products";
import { CATEGORIES } from "@/lib/constants";

export const dynamic = "force-dynamic";

export default async function CategoryPage({
  params,
  searchParams,
}: {
  params: { kategoria: string };
  searchParams: { sortowanie?: string };
}) {
  const category = CATEGORIES.find((c) => c.slug === params.kategoria);
  if (!category) notFound();

  const sort = (searchParams.sortowanie as ProductSort) ?? "newest";
  const products = await getActiveProducts({ categorySlug: category.slug, sort });

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <p className="text-sm text-foreground/50">
        <Link href="/sklep" className="hover:text-accent">
          Sklep
        </Link>{" "}
        / {category.name}
      </p>
      <h1 className="mt-2 font-display text-3xl text-foreground">{category.name}</h1>

      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[240px_1fr]">
        <CategorySidebar activeSlug={category.slug} />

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
            emptyMessage="W tej kategorii nie ma jeszcze produktów. Wróć tu wkrótce."
          />
        </div>
      </div>
    </div>
  );
}
