import Link from "next/link";
import { SHOP_ADDRESS } from "@/lib/constants";

export default function OrderConfirmationPage({
  searchParams,
}: {
  searchParams: { numer?: string };
}) {
  const orderNumber = searchParams.numer;

  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6 lg:px-8">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-accent-light text-accent">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="h-8 w-8"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
        </svg>
      </div>

      <h1 className="mt-6 font-display text-3xl text-foreground">Dziękujemy za zamówienie!</h1>

      {orderNumber && (
        <p className="mt-3 text-lg text-foreground">
          Numer zamówienia: <span className="font-medium text-accent">{orderNumber}</span>
        </p>
      )}

      <p className="mt-4 text-sm leading-relaxed text-foreground/70">
        Potwierdzenie zostało wysłane na podany adres e-mail. Skontaktujemy się z Tobą,
        jeśli będziemy potrzebować dodatkowych informacji dotyczących realizacji.
        W przypadku odbioru osobistego zamówienie będzie czekać na Ciebie w naszej
        kwiaciarni: {SHOP_ADDRESS}.
      </p>

      <Link
        href="/sklep"
        className="mt-8 inline-block rounded-full bg-accent px-8 py-3 text-sm font-medium text-white transition-all duration-200 hover:bg-accent/90"
      >
        Wróć do sklepu
      </Link>
    </div>
  );
}
