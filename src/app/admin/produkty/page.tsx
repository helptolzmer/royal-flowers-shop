import Link from "next/link";
import Image from "next/image";
import { createClient } from "@/lib/supabase/server";
import type { Product } from "@/types/database";
import { formatPrice } from "@/lib/utils";
import { ProductActiveToggle } from "@/components/admin/ProductActiveToggle";

export const dynamic = "force-dynamic";

async function getAllProducts(): Promise<Product[]> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("products")
    .select("*, category:categories(*)")
    .order("created_at", { ascending: false });

  if (error) return [];
  return (data ?? []) as unknown as Product[];
}

export default async function AdminProductsPage() {
  const products = await getAllProducts();

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-3xl text-foreground">Produkty</h1>
        <Link
          href="/admin/produkty/nowy"
          className="rounded-full bg-accent px-6 py-2 text-sm font-medium text-white transition-all duration-200 hover:bg-accent/90"
        >
          Nowy produkt
        </Link>
      </div>

      <div className="mt-6 overflow-x-auto rounded-lg border border-border">
        <table className="w-full text-left text-sm">
          <thead className="bg-accent-light text-xs uppercase text-foreground/60">
            <tr>
              <th className="px-4 py-3">Zdjęcie</th>
              <th className="px-4 py-3">Nazwa</th>
              <th className="px-4 py-3">Kategoria</th>
              <th className="px-4 py-3">Cena</th>
              <th className="px-4 py-3">Stan</th>
              <th className="px-4 py-3">Aktywny</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {products.map((product) => (
              <tr key={product.id} className="transition-colors duration-200 hover:bg-accent-light/40">
                <td className="px-4 py-3">
                  <div className="relative h-12 w-16 overflow-hidden rounded bg-accent-light">
                    {product.images?.[0] && (
                      <Image
                        src={product.images[0]}
                        alt={product.name}
                        fill
                        className="object-cover"
                      />
                    )}
                  </div>
                </td>
                <td className="px-4 py-3 font-medium">{product.name}</td>
                <td className="px-4 py-3 text-foreground/60">{product.category?.name ?? "-"}</td>
                <td className="px-4 py-3">{formatPrice(product.price)}</td>
                <td className="px-4 py-3">{product.stock}</td>
                <td className="px-4 py-3">
                  <ProductActiveToggle productId={product.id} isActive={product.is_active} />
                </td>
                <td className="px-4 py-3 text-right">
                  <Link href={`/admin/produkty/${product.id}`} className="text-accent">
                    Edytuj
                  </Link>
                </td>
              </tr>
            ))}
            {products.length === 0 && (
              <tr>
                <td colSpan={7} className="px-4 py-8 text-center text-foreground/60">
                  Brak produktów.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
