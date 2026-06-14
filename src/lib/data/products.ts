import { createClient } from "@/lib/supabase/server";
import type { Product } from "@/types/database";
import { getCategoryBySlug } from "./categories";

const PRODUCT_SELECT = "*, category:categories(*)";

export type ProductSort = "newest" | "price-asc" | "price-desc";

export async function getFeaturedProducts(limit = 8): Promise<Product[]> {
  try {
    const supabase = createClient();
    const { data, error } = await supabase
      .from("products")
      .select(PRODUCT_SELECT)
      .eq("is_active", true)
      .order("created_at", { ascending: false })
      .limit(limit);

    if (error) throw error;
    return (data ?? []) as unknown as Product[];
  } catch {
    return [];
  }
}

export async function getActiveProducts(
  options: { categorySlug?: string; sort?: ProductSort } = {}
): Promise<Product[]> {
  try {
    const supabase = createClient();
    let query = supabase
      .from("products")
      .select(PRODUCT_SELECT)
      .eq("is_active", true);

    if (options.categorySlug) {
      const category = await getCategoryBySlug(options.categorySlug);
      if (!category) return [];
      query = query.eq("category_id", category.id);
    }

    switch (options.sort) {
      case "price-asc":
        query = query.order("price", { ascending: true });
        break;
      case "price-desc":
        query = query.order("price", { ascending: false });
        break;
      default:
        query = query.order("created_at", { ascending: false });
    }

    const { data, error } = await query;
    if (error) throw error;
    return (data ?? []) as unknown as Product[];
  } catch {
    return [];
  }
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  try {
    const supabase = createClient();
    const { data, error } = await supabase
      .from("products")
      .select(PRODUCT_SELECT)
      .eq("slug", slug)
      .eq("is_active", true)
      .single();

    if (error) throw error;
    return data as unknown as Product;
  } catch {
    return null;
  }
}

export async function getRelatedProducts(
  categoryId: string,
  excludeProductId: string,
  limit = 4
): Promise<Product[]> {
  try {
    const supabase = createClient();
    const { data, error } = await supabase
      .from("products")
      .select(PRODUCT_SELECT)
      .eq("category_id", categoryId)
      .eq("is_active", true)
      .neq("id", excludeProductId)
      .limit(limit);

    if (error) throw error;
    return (data ?? []) as unknown as Product[];
  } catch {
    return [];
  }
}
