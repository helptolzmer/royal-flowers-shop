import Link from "next/link";
import { CATEGORIES, SHOP_ADDRESS, SHOP_NAME, SHOP_NIP } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <p className="font-display text-xl text-foreground">{SHOP_NAME}</p>
          <p className="mt-3 text-sm leading-6 text-foreground/70">
            Kwiaciarnia w Nowym Sączu — bukiety, kompozycje kwiatowe i dekoracje
            na każdą okazję.
          </p>
          <p className="mt-3 text-sm leading-6 text-foreground/70">
            {SHOP_ADDRESS}
            <br />
            NIP: {SHOP_NIP}
          </p>
        </div>

        <div>
          <p className="text-sm font-medium text-foreground">Kategorie</p>
          <ul className="mt-3 space-y-2">
            {CATEGORIES.map((category) => (
              <li key={category.slug}>
                <Link
                  href={`/sklep/${category.slug}`}
                  className="text-sm text-foreground/70 transition-all duration-200 hover:text-accent"
                >
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-medium text-foreground">Sklep</p>
          <ul className="mt-3 space-y-2">
            <li>
              <Link
                href="/sklep"
                className="text-sm text-foreground/70 transition-all duration-200 hover:text-accent"
              >
                Wszystkie produkty
              </Link>
            </li>
            <li>
              <Link
                href="/koszyk"
                className="text-sm text-foreground/70 transition-all duration-200 hover:text-accent"
              >
                Koszyk
              </Link>
            </li>
            <li>
              <Link
                href="/zamowienie"
                className="text-sm text-foreground/70 transition-all duration-200 hover:text-accent"
              >
                Zamówienie
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border py-6 text-center text-xs text-foreground/50">
        © {new Date().getFullYear()} {SHOP_NAME}. Wszelkie prawa zastrzeżone.
      </div>
    </footer>
  );
}
