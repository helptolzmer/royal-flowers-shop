import Link from "next/link";
import clsx from "clsx";
import { CATEGORIES } from "@/lib/constants";

export function CategorySidebar({ activeSlug }: { activeSlug?: string }) {
  return (
    <nav className="space-y-1">
      <Link
        href="/sklep"
        className={clsx(
          "block rounded-md px-3 py-2 text-sm transition-all duration-200 hover:bg-accent-light hover:text-accent",
          !activeSlug && "bg-accent-light text-accent"
        )}
      >
        Wszystkie produkty
      </Link>
      {CATEGORIES.map((category) => (
        <Link
          key={category.slug}
          href={`/sklep/${category.slug}`}
          className={clsx(
            "block rounded-md px-3 py-2 text-sm transition-all duration-200 hover:bg-accent-light hover:text-accent",
            activeSlug === category.slug && "bg-accent-light text-accent"
          )}
        >
          {category.name}
        </Link>
      ))}
    </nav>
  );
}
