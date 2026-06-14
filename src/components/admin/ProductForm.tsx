"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { slugify } from "@/lib/utils";
import type { Category, Product, SizeClass } from "@/types/database";

const inputClass =
  "w-full rounded-lg border border-border bg-background px-3 py-2 text-sm transition-all duration-200 focus:border-accent focus:outline-none";

export function ProductForm({
  product,
  categories,
}: {
  product: Product | null;
  categories: Category[];
}) {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [name, setName] = useState(product?.name ?? "");
  const [slug, setSlug] = useState(product?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(Boolean(product));
  const [description, setDescription] = useState(product?.description ?? "");
  const [price, setPrice] = useState(product ? String(product.price) : "");
  const [categoryId, setCategoryId] = useState(product?.category_id ?? categories[0]?.id ?? "");
  const [sizeClass, setSizeClass] = useState<SizeClass>(product?.size_class ?? "small");
  const [stock, setStock] = useState(product ? String(product.stock) : "0");
  const [isActive, setIsActive] = useState(product?.is_active ?? true);
  const [images, setImages] = useState<string[]>(product?.images ?? []);

  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleNameChange = (value: string) => {
    setName(value);
    if (!slugTouched) {
      setSlug(slugify(value));
    }
  };

  const handleCategoryChange = (id: string) => {
    setCategoryId(id);
    const category = categories.find((c) => c.id === id);
    if (category) setSizeClass(category.size_class);
  };

  const handleImageUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setError(null);
    try {
      const supabase = createClient();
      const ext = file.name.split(".").pop();
      const path = `${slug || "produkt"}-${Date.now()}.${ext}`;

      const { error: uploadError } = await supabase.storage
        .from("product-images")
        .upload(path, file);

      if (uploadError) throw uploadError;

      const { data } = supabase.storage.from("product-images").getPublicUrl(path);
      setImages((prev) => [...prev, data.publicUrl]);
    } catch {
      setError("Nie udało się wczytać zdjęcia.");
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleRemoveImage = (url: string) => {
    setImages((prev) => prev.filter((img) => img !== url));
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const supabase = createClient();
      const payload = {
        name: name.trim(),
        slug: slug.trim() || slugify(name),
        description: description.trim() || null,
        price: Number(price),
        category_id: categoryId || null,
        size_class: sizeClass,
        images,
        stock: Number(stock),
        is_active: isActive,
      };

      if (product) {
        const { error: updateError } = await supabase
          .from("products")
          .update(payload)
          .eq("id", product.id);
        if (updateError) throw updateError;
      } else {
        const { error: insertError } = await supabase.from("products").insert(payload);
        if (insertError) throw insertError;
      }

      router.push("/admin/produkty");
      router.refresh();
    } catch {
      setError("Nie udało się zapisać produktu. Sprawdź dane i spróbuj ponownie.");
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!product) return;
    if (!window.confirm("Czy na pewno usunąć ten produkt?")) return;

    setSubmitting(true);
    setError(null);
    try {
      const supabase = createClient();
      const { error: deleteError } = await supabase.from("products").delete().eq("id", product.id);
      if (deleteError) throw deleteError;

      router.push("/admin/produkty");
      router.refresh();
    } catch {
      setError("Nie udało się usunąć produktu.");
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-2">
      <div className="space-y-4">
        <label className="block text-sm">
          <span className="mb-1 block text-foreground/70">Nazwa</span>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => handleNameChange(e.target.value)}
            className={inputClass}
          />
        </label>

        <label className="block text-sm">
          <span className="mb-1 block text-foreground/70">Slug (adres URL)</span>
          <input
            type="text"
            required
            value={slug}
            onChange={(e) => {
              setSlugTouched(true);
              setSlug(e.target.value);
            }}
            className={inputClass}
          />
        </label>

        <label className="block text-sm">
          <span className="mb-1 block text-foreground/70">Opis</span>
          <textarea
            value={description ?? ""}
            onChange={(e) => setDescription(e.target.value)}
            rows={5}
            className={inputClass}
          />
        </label>

        <div className="grid grid-cols-2 gap-4">
          <label className="block text-sm">
            <span className="mb-1 block text-foreground/70">Cena (PLN)</span>
            <input
              type="number"
              step="0.01"
              min="0"
              required
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className={inputClass}
            />
          </label>

          <label className="block text-sm">
            <span className="mb-1 block text-foreground/70">Stan magazynowy</span>
            <input
              type="number"
              min="0"
              required
              value={stock}
              onChange={(e) => setStock(e.target.value)}
              className={inputClass}
            />
          </label>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <label className="block text-sm">
            <span className="mb-1 block text-foreground/70">Kategoria</span>
            <select
              value={categoryId}
              onChange={(e) => handleCategoryChange(e.target.value)}
              className={inputClass}
            >
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </label>

          <label className="block text-sm">
            <span className="mb-1 block text-foreground/70">Gabaryt</span>
            <select
              value={sizeClass}
              onChange={(e) => setSizeClass(e.target.value as SizeClass)}
              className={inputClass}
            >
              <option value="small">Mały (InPost)</option>
              <option value="large">Duży (DPD/DHL/odbiór)</option>
            </select>
          </label>
        </div>

        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={isActive}
            onChange={(e) => setIsActive(e.target.checked)}
            className="h-4 w-4 accent-accent"
          />
          <span>Produkt aktywny (widoczny w sklepie)</span>
        </label>
      </div>

      <div className="space-y-4">
        <div>
          <span className="mb-1 block text-sm text-foreground/70">Zdjęcia</span>
          <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
            {images.map((url) => (
              <div key={url} className="group relative aspect-square overflow-hidden rounded-lg border border-border">
                <Image src={url} alt="" fill className="object-cover" />
                <button
                  type="button"
                  onClick={() => handleRemoveImage(url)}
                  className="absolute right-1 top-1 rounded-full bg-white/90 px-2 py-0.5 text-xs text-foreground transition-all duration-200 hover:bg-white"
                >
                  Usuń
                </button>
              </div>
            ))}
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            disabled={uploading}
            className="mt-3 block w-full text-sm"
          />
          {uploading && <p className="mt-1 text-xs text-foreground/60">Wczytywanie...</p>}
        </div>

        {error && <p className="text-sm text-red-600">{error}</p>}

        <div className="flex flex-wrap gap-3">
          <button
            type="submit"
            disabled={submitting}
            className="rounded-full bg-accent px-8 py-3 text-sm font-medium text-white transition-all duration-200 hover:bg-accent/90 disabled:cursor-not-allowed disabled:bg-foreground/30"
          >
            {submitting ? "Zapisywanie..." : "Zapisz produkt"}
          </button>

          {product && (
            <button
              type="button"
              onClick={handleDelete}
              disabled={submitting}
              className="rounded-full border border-border px-8 py-3 text-sm font-medium text-red-600 transition-all duration-200 hover:border-red-600 disabled:cursor-not-allowed disabled:opacity-60"
            >
              Usuń produkt
            </button>
          )}
        </div>
      </div>
    </form>
  );
}
