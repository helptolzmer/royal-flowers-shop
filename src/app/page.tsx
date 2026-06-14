import Link from "next/link";
import { ProductGrid } from "@/components/product/ProductGrid";
import { getFeaturedProducts } from "@/lib/data/products";
import { CATEGORIES } from "@/lib/constants";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const featuredProducts = await getFeaturedProducts(8);

  return (
    <div>
      {/* Hero */}
      <section className="border-b border-border bg-accent-light">
        <div className="mx-auto flex max-w-7xl flex-col items-start gap-6 px-4 py-24 sm:px-6 lg:px-8">
          <h1 className="font-display text-4xl leading-tight text-foreground sm:text-5xl lg:text-6xl">
            Kwiaty na każdą okazję,
            <br />w sercu Nowego Sącza
          </h1>
          <p className="max-w-xl text-base text-foreground/70">
            Bukiety, kompozycje, dekoracje i donice — komponowane ręcznie,
            dostarczane z troską. Zamów online lub odbierz osobiście przy
            ul. Jana Długosza 27.
          </p>
          <Link
            href="/sklep"
            className="rounded-full bg-accent px-8 py-3 text-sm font-medium text-white transition-all duration-200 hover:bg-accent/90"
          >
            Przejdź do sklepu
          </Link>
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl text-foreground">Kategorie</h2>
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {CATEGORIES.map((category) => (
            <Link
              key={category.slug}
              href={`/sklep/${category.slug}`}
              className="group flex aspect-[4/3] flex-col items-center justify-center rounded-lg bg-accent-light p-4 text-center transition-all duration-200 hover:shadow-lg"
            >
              <span className="font-display text-lg text-foreground transition-all duration-200 group-hover:text-accent">
                {category.name}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured products */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl text-foreground">Wyróżnione produkty</h2>
        <div className="mt-8">
          <ProductGrid
            products={featuredProducts}
            emptyMessage="Wkrótce dodamy tu nowe produkty. Zajrzyj do pełnego katalogu."
          />
        </div>
      </section>
    </div>
  );
}
