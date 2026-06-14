import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/utils";
import type { Product } from "@/types/database";

export function ProductCard({ product }: { product: Product }) {
  const image = product.images?.[0];

  return (
    <Link href={`/produkt/${product.slug}`} className="group block">
      <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-accent-light transition-all duration-200 group-hover:shadow-lg">
        {image ? (
          <Image
            src={image}
            alt={product.name}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-all duration-200 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-accent/40">
            <FlowerIcon />
          </div>
        )}
      </div>
      <div className="mt-3 space-y-1">
        {product.category?.name && (
          <p className="text-xs uppercase tracking-wide text-foreground/50">
            {product.category.name}
          </p>
        )}
        <h3 className="font-display text-lg text-foreground">{product.name}</h3>
        <p className="text-sm font-medium text-accent">{formatPrice(product.price)}</p>
      </div>
    </Link>
  );
}

function FlowerIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1}
      stroke="currentColor"
      className="h-16 w-16"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 12a3 3 0 100-6 3 3 0 000 6zm0 0a3 3 0 100 6 3 3 0 000-6zm0 0a3 3 0 10-6 0 3 3 0 006 0zm0 0a3 3 0 106 0 3 3 0 00-6 0zm0 6v3m0-15V3"
      />
    </svg>
  );
}
