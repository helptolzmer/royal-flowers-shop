"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import clsx from "clsx";
import { createClient } from "@/lib/supabase/client";
import { SHOP_NAME } from "@/lib/constants";

const LINKS = [
  { href: "/admin/zamowienia", label: "Zamówienia" },
  { href: "/admin/produkty", label: "Produkty" },
];

export function AdminSidebar({ userEmail }: { userEmail: string }) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/admin/login");
    router.refresh();
  };

  return (
    <aside className="flex w-full flex-col border-b border-border bg-accent-light px-4 py-4 lg:w-64 lg:min-h-screen lg:border-b-0 lg:border-r lg:px-6 lg:py-8">
      <div>
        <p className="font-display text-lg text-foreground">{SHOP_NAME}</p>
        <p className="text-xs text-foreground/60">Panel administracyjny</p>
      </div>

      <nav className="mt-6 flex gap-2 lg:mt-10 lg:flex-col">
        {LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={clsx(
              "rounded-lg px-3 py-2 text-sm font-medium transition-all duration-200",
              pathname.startsWith(link.href)
                ? "bg-accent text-white"
                : "text-foreground/70 hover:bg-white"
            )}
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <div className="mt-auto pt-6 lg:pt-10">
        <p className="truncate text-xs text-foreground/60">{userEmail}</p>
        <button
          onClick={handleLogout}
          className="mt-2 rounded-full border border-border bg-white px-4 py-2 text-xs font-medium text-foreground transition-all duration-200 hover:border-accent"
        >
          Wyloguj się
        </button>
      </div>
    </aside>
  );
}
