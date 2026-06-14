"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { CartSummary } from "@/components/cart/CartSummary";
import { createClient } from "@/lib/supabase/client";
import { sendOrderEmails } from "@/lib/emailjs";
import {
  DELIVERY_LABELS,
  DELIVERY_PRICES,
  getAvailableDeliveryMethods,
} from "@/lib/delivery";
import { isNonEmpty, isValidEmail, isValidPhone, isValidPostalCode } from "@/lib/validation";
import { SHOP_ADDRESS } from "@/lib/constants";
import type { DeliveryAddress, DeliveryMethod, OrderRow } from "@/types/database";

export function CheckoutForm() {
  const { items, subtotal, clear } = useCart();
  const router = useRouter();

  const availableMethods = useMemo(() => getAvailableDeliveryMethods(items), [items]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>(availableMethods[0]);
  const [paczkomatId, setPaczkomatId] = useState("");
  const [street, setStreet] = useState("");
  const [city, setCity] = useState("");
  const [zip, setZip] = useState("");
  const [notes, setNotes] = useState("");

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6 lg:px-8">
        <h1 className="font-display text-3xl text-foreground">Twój koszyk jest pusty</h1>
        <p className="mt-3 text-foreground/60">
          Dodaj produkty do koszyka, aby przejść do zamówienia.
        </p>
        <Link
          href="/sklep"
          className="mt-6 inline-block rounded-full bg-accent px-8 py-3 text-sm font-medium text-white transition-all duration-200 hover:bg-accent/90"
        >
          Przejdź do sklepu
        </Link>
      </div>
    );
  }

  const deliveryCost = DELIVERY_PRICES[deliveryMethod];
  const total = subtotal + deliveryCost;

  const validate = (): boolean => {
    const nextErrors: Record<string, string> = {};

    if (!isNonEmpty(name)) nextErrors.name = "Podaj imię i nazwisko.";
    if (!isValidEmail(email)) nextErrors.email = "Podaj prawidłowy adres e-mail.";
    if (!isValidPhone(phone)) nextErrors.phone = "Podaj prawidłowy numer telefonu.";

    if (deliveryMethod === "inpost" && !isNonEmpty(paczkomatId)) {
      nextErrors.paczkomatId = "Podaj numer paczkomatu InPost.";
    }

    if (deliveryMethod === "dpd" || deliveryMethod === "dhl") {
      if (!isNonEmpty(street)) nextErrors.street = "Podaj ulicę i numer.";
      if (!isNonEmpty(city)) nextErrors.city = "Podaj miasto.";
      if (!isValidPostalCode(zip)) nextErrors.zip = "Podaj kod pocztowy w formacie XX-XXX.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildDeliveryAddress = (): DeliveryAddress | null => {
    switch (deliveryMethod) {
      case "inpost":
        return { paczkomat_id: paczkomatId.trim() };
      case "dpd":
      case "dhl":
        return { street: street.trim(), city: city.trim(), zip: zip.trim() };
      case "personal":
      default:
        return null;
    }
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setSubmitError(null);

    if (!validate()) return;

    setSubmitting(true);
    try {
      const supabase = createClient();
      const { data, error } = await supabase
        .from("orders")
        .insert({
          customer_name: name.trim(),
          customer_email: email.trim(),
          customer_phone: phone.trim(),
          delivery_method: deliveryMethod,
          delivery_address: buildDeliveryAddress(),
          items: items.map((item) => ({
            product_id: item.productId,
            name: item.name,
            price: item.price,
            quantity: item.quantity,
          })),
          subtotal,
          delivery_cost: deliveryCost,
          total,
          notes: notes.trim() || null,
        })
        .select()
        .single();

      if (error) throw error;

      const order = data as unknown as OrderRow;

      await sendOrderEmails(order);

      clear();
      router.push(`/zamowienie/potwierdzenie?numer=${encodeURIComponent(order.order_number)}`);
    } catch {
      setSubmitError(
        "Nie udało się złożyć zamówienia. Sprawdź połączenie i spróbuj ponownie."
      );
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mt-8 grid grid-cols-1 gap-12 lg:grid-cols-[1fr_360px]">
      <div className="space-y-10">
        {/* Dane kontaktowe */}
        <section>
          <h2 className="font-display text-xl text-foreground">Dane kontaktowe</h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="Imię i nazwisko" error={errors.name} className="sm:col-span-2">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={inputClass}
              />
            </Field>
            <Field label="E-mail" error={errors.email}>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={inputClass}
              />
            </Field>
            <Field label="Telefon" error={errors.phone}>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className={inputClass}
              />
            </Field>
          </div>
        </section>

        {/* Dostawa */}
        <section>
          <h2 className="font-display text-xl text-foreground">Dostawa</h2>
          <div className="mt-4 space-y-3">
            {availableMethods.map((method) => (
              <label
                key={method}
                className="flex cursor-pointer items-center gap-3 rounded-lg border border-border px-4 py-3 transition-all duration-200 hover:border-accent"
              >
                <input
                  type="radio"
                  name="delivery-method"
                  value={method}
                  checked={deliveryMethod === method}
                  onChange={() => setDeliveryMethod(method)}
                  className="h-4 w-4 accent-accent"
                />
                <span className="flex-1 text-sm">{DELIVERY_LABELS[method]}</span>
                <span className="text-sm text-foreground/60">
                  {DELIVERY_PRICES[method] === 0 ? "Bezpłatnie" : `${DELIVERY_PRICES[method].toFixed(2)} zł`}
                </span>
              </label>
            ))}
          </div>

          {deliveryMethod === "inpost" && (
            <div className="mt-4">
              <Field label="Numer / ID paczkomatu InPost" error={errors.paczkomatId}>
                <input
                  type="text"
                  placeholder="np. NSA01M"
                  value={paczkomatId}
                  onChange={(e) => setPaczkomatId(e.target.value)}
                  className={inputClass}
                />
              </Field>
            </div>
          )}

          {(deliveryMethod === "dpd" || deliveryMethod === "dhl") && (
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="Ulica i numer" error={errors.street} className="sm:col-span-2">
                <input
                  type="text"
                  value={street}
                  onChange={(e) => setStreet(e.target.value)}
                  className={inputClass}
                />
              </Field>
              <Field label="Miasto" error={errors.city}>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className={inputClass}
                />
              </Field>
              <Field label="Kod pocztowy" error={errors.zip}>
                <input
                  type="text"
                  placeholder="33-300"
                  value={zip}
                  onChange={(e) => setZip(e.target.value)}
                  className={inputClass}
                />
              </Field>
            </div>
          )}

          {deliveryMethod === "personal" && (
            <div className="mt-4 rounded-lg bg-accent-light px-4 py-3 text-sm text-foreground/80">
              Odbiór osobisty: {SHOP_ADDRESS}
            </div>
          )}
        </section>

        {/* Uwagi */}
        <section>
          <h2 className="font-display text-xl text-foreground">Uwagi do zamówienia</h2>
          <div className="mt-4">
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={4}
              placeholder="Np. prośba o dołączenie bilecika, preferowana godzina dostawy..."
              className={inputClass}
            />
          </div>
        </section>
      </div>

      {/* Podsumowanie */}
      <div className="space-y-4">
        <CartSummary
          subtotal={subtotal}
          deliveryCost={deliveryCost}
          deliveryLabel={DELIVERY_LABELS[deliveryMethod]}
          total={total}
        />

        {submitError && <p className="text-sm text-red-600">{submitError}</p>}

        <button
          type="submit"
          disabled={submitting}
          className="block w-full rounded-full bg-accent px-8 py-3 text-center text-sm font-medium text-white transition-all duration-200 hover:bg-accent/90 disabled:cursor-not-allowed disabled:bg-foreground/30"
        >
          {submitting ? "Wysyłanie..." : "Złóż zamówienie"}
        </button>
      </div>
    </form>
  );
}

const inputClass =
  "w-full rounded-lg border border-border bg-background px-3 py-2 text-sm transition-all duration-200 focus:border-accent focus:outline-none";

function Field({
  label,
  error,
  className,
  children,
}: {
  label: string;
  error?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <label className={`block text-sm ${className ?? ""}`}>
      <span className="mb-1 block text-foreground/70">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs text-red-600">{error}</span>}
    </label>
  );
}
