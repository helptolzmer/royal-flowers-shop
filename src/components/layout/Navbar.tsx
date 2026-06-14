"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { CATEGORIES } from "@/lib/constants";

export function Navbar() {
  const { totalItems } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCategoriesOpen, setIsCategoriesOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="font-display text-2xl tracking-tight text-foreground">
          Royal Flowers
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-8 md:flex">
          <Link
            href="/"
            className="text-sm transition-all duration-200 hover:text-accent"
          >
            Strona główna
          </Link>
          <Link
            href="/sklep"
            className="text-sm transition-all duration-200 hover:text-accent"
          >
            Sklep
          </Link>
          <div
            className="relative"
            onMouseEnter={() => setIsCategoriesOpen(true)}
            onMouseLeave={() => setIsCategoriesOpen(false)}
          >
            <button className="text-sm transition-all duration-200 hover:text-accent">
              Kategorie
            </button>
            {isCategoriesOpen && (
              <div className="absolute left-1/2 top-full w-64 -translate-x-1/2 pt-2">
                <div className="rounded-lg border border-border bg-background p-2 shadow-lg">
                  {CATEGORIES.map((category) => (
                    <Link
                      key={category.slug}
                      href={`/sklep/${category.slug}`}
                      className="block rounded-md px-3 py-2 text-sm transition-all duration-200 hover:bg-accent-light hover:text-accent"
                    >
                      {category.name}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Link
            href="/koszyk"
            className="relative flex h-10 w-10 items-center justify-center rounded-full transition-all duration-200 hover:bg-accent-light"
            aria-label="Koszyk"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="h-6 w-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z"
              />
            </svg>
            {totalItems > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-xs font-medium text-white">
                {totalItems}
              </span>
            )}
          </Link>

          {/* Mobile menu toggle */}
          <button
            className="flex h-10 w-10 items-center justify-center rounded-full transition-all duration-200 hover:bg-accent-light md:hidden"
            aria-label="Menu"
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="h-6 w-6"
            >
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5M3.75 17.25h16.5" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile nav */}
      {isMenuOpen && (
        <div className="border-t border-border bg-background md:hidden">
          <div className="flex flex-col gap-1 px-4 py-4">
            <Link
              href="/"
              className="rounded-md px-3 py-2 text-sm transition-all duration-200 hover:bg-accent-light hover:text-accent"
              onClick={() => setIsMenuOpen(false)}
            >
              Strona główna
            </Link>
            <Link
              href="/sklep"
              className="rounded-md px-3 py-2 text-sm transition-all duration-200 hover:bg-accent-light hover:text-accent"
              onClick={() => setIsMenuOpen(false)}
            >
              Sklep
            </Link>
            <div className="px-3 py-2 text-xs font-medium uppercase tracking-wide text-foreground/50">
              Kategorie
            </div>
            {CATEGORIES.map((category) => (
              <Link
                key={category.slug}
                href={`/sklep/${category.slug}`}
                className="rounded-md px-3 py-2 text-sm transition-all duration-200 hover:bg-accent-light hover:text-accent"
                onClick={() => setIsMenuOpen(false)}
              >
                {category.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
