import Link from "next/link";
import { getCategories } from "@/lib/data/categories";
import { ProductForm } from "@/components/admin/ProductForm";

export const dynamic = "force-dynamic";

export default async function NewProductPage() {
  const categories = await getCategories();

  return (
    <div>
      <Link href="/admin/produkty" className="text-sm text-accent">
        ← Wszystkie produkty
      </Link>
      <h1 className="mt-2 font-display text-3xl text-foreground">Nowy produkt</h1>
      <ProductForm product={null} categories={categories} />
    </div>
  );
}
