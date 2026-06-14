import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getCategories } from "@/lib/data/categories";
import type { Product } from "@/types/database";
import { ProductForm } from "@/components/admin/ProductForm";

export const dynamic = "force-dynamic";

async function getProduct(id: string): Promise<Product | null> {
  const supabase = createClient();
  const { data, error } = await supabase.from("products").select("*").eq("id", id).single();
  if (error) return null;
  return data as unknown as Product;
}

export default async function EditProductPage({ params }: { params: { id: string } }) {
  const [product, categories] = await Promise.all([getProduct(params.id), getCategories()]);

  if (!product) notFound();

  return (
    <div>
      <Link href="/admin/produkty" className="text-sm text-accent">
        ← Wszystkie produkty
      </Link>
      <h1 className="mt-2 font-display text-3xl text-foreground">Edytuj produkt</h1>
      <ProductForm product={product} categories={categories} />
    </div>
  );
}
