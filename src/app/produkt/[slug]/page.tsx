import Link from "next/link";
import { notFound } from "next/navigation";
import { getProductBySlug, getRelatedProducts } from "@/lib/data/products";
import { ProductGallery } from "@/components/product/ProductGallery";
import { AddToCartForm } from "@/components/product/AddToCartForm";
import { ProductGrid } from "@/components/product/ProductGrid";
import { formatPrice } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function ProductPage({
  params,
}: {
  params: { slug: string };
}) {
  const product = await getProductBySlug(params.slug);
  if (!product) notFound();

  const related = product.category_id
    ? await getRelatedProducts(product.category_id, product.id, 4)
    : [];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <p className="text-sm text-foreground/50">
        <Link href="/sklep" className="hover:text-accent">
          Sklep
        </Link>
        {product.category && (
          <>
            {" / "}
            <Link href={`/sklep/${product.category.slug}`} className="hover:text-accent">
              {product.category.name}
            </Link>
          </>
        )}
        {` / ${product.name}`}
      </p>

      <div className="mt-6 grid grid-cols-1 gap-12 lg:grid-cols-2">
        <ProductGallery images={product.images ?? []} name={product.name} />

        <div className="flex flex-col gap-6">
          <div>
            <h1 className="font-display text-3xl text-foreground sm:text-4xl">
              {product.name}
            </h1>
            <p className="mt-2 text-xl font-medium text-accent">
              {formatPrice(product.price)}
            </p>
          </div>

          {product.description && (
            <p className="whitespace-pre-line text-base leading-relaxed text-foreground/70">
              {product.description}
            </p>
          )}

          <AddToCartForm product={product} />

          {product.stock <= 0 && (
            <p className="text-sm text-red-600">Produkt tymczasowo niedostępny.</p>
          )}
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-20">
          <h2 className="font-display text-2xl text-foreground">Podobne produkty</h2>
          <div className="mt-8">
            <ProductGrid products={related} />
          </div>
        </section>
      )}
    </div>
  );
}
