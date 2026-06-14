# Royal Flowers — sklep internetowy

Sklep internetowy kwiaciarni **Royal Flowers** (Nowy Sącz), zbudowany na
Next.js 14 (App Router) + TypeScript + Tailwind CSS + Supabase + EmailJS.

## Stos technologiczny

- **Next.js 14** (App Router, `src/` directory)
- **TypeScript** + **Tailwind CSS**
- **Supabase** — baza danych (PostgreSQL), autentykacja panelu admina, Storage na zdjęcia produktów
- **EmailJS** — powiadomienia e-mail o nowych zamówieniach i zmianach statusu
- **Przelewy24** — przygotowany placeholder integracji (płatności online nie są jeszcze aktywne)

## Konfiguracja Supabase

1. Utwórz nowy projekt na [supabase.com](https://supabase.com).
2. W **SQL Editor** uruchom po kolei:
   - `supabase/schema.sql` — tabele `categories`, `products`, `orders`, RLS,
     trigger generujący numery zamówień (`RF-YYYY-XXXX`) oraz bucket Storage
     `product-images` z politykami dostępu.
   - `supabase/seed.sql` — startowe 8 kategorii produktów.
3. W **Authentication → Users** utwórz konto administratora (e-mail + hasło)
   — tym kontem będziesz logować się do `/admin`.
4. W **Project Settings → API** skopiuj `Project URL` oraz `anon public` key
   do zmiennych środowiskowych (patrz poniżej).

## Zmienne środowiskowe

Skopiuj `.env.local.example` do `.env.local` i wypełnij wartości:

```bash
cp .env.local.example .env.local
```

| Zmienna | Opis |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | URL projektu Supabase |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | publiczny (anon) klucz API Supabase |
| `SUPABASE_SERVICE_ROLE_KEY` | klucz serwisowy (do ewentualnych zadań administracyjnych, nieużywany w runtime) |
| `NEXT_PUBLIC_EMAILJS_SERVICE_ID` | ID usługi EmailJS |
| `NEXT_PUBLIC_EMAILJS_TEMPLATE_OWNER` | ID szablonu powiadomienia dla właściciela (nowe zamówienie) |
| `NEXT_PUBLIC_EMAILJS_TEMPLATE_CUSTOMER` | ID szablonu potwierdzenia/aktualizacji dla klienta |
| `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY` | publiczny klucz EmailJS |
| `NEXT_PUBLIC_DELIVERY_INPOST_PRICE` | cena dostawy InPost Paczkomat (PLN) |
| `NEXT_PUBLIC_DELIVERY_DPD_PRICE` | cena dostawy DPD (PLN) |
| `NEXT_PUBLIC_DELIVERY_DHL_PRICE` | cena dostawy DHL (PLN) |
| `P24_MERCHANT_ID` | ID merchanta Przelewy24 (placeholder, domyślnie `395875`) |
| `P24_API_KEY` | klucz API Przelewy24 (placeholder) |
| `P24_CRC` | klucz CRC Przelewy24 (placeholder) |

Jeśli zmienne EmailJS nie są ustawione, wysyłka powiadomień jest pomijana
(zamówienie i tak zapisuje się w bazie).

### Szablony EmailJS

Utwórz w panelu EmailJS dwa szablony i podaj ich ID powyżej. Dostępne
zmienne (`{{...}}`) przekazywane do każdego szablonu:

`order_number`, `customer_name`, `customer_email`, `customer_phone`,
`delivery_method`, `delivery_address`, `items_text`, `subtotal`,
`delivery_cost`, `total`, `notes`, `status`, `tracking_number`.

## Uruchomienie lokalne

```bash
npm install
npm run dev
```

Otwórz [http://localhost:3000](http://localhost:3000).

Panel administracyjny dostępny jest pod `/admin` (wymaga zalogowania kontem
utworzonym w Supabase Auth).

## Płatności online (Przelewy24)

Płatności online **nie są jeszcze wdrożone**. Zamówienia są zapisywane ze
statusem `payment_status = "pending"` i opłacane poza systemem (przy
odbiorze osobistym lub przelewem tradycyjnym). Struktura pod przyszłą
integrację z REST API Przelewy24 znajduje się w `src/lib/przelewy24.ts`
(`initiatePayment()`, `isPrzelewy24Configured()`).

## Wdrożenie na Vercel

1. Zaimportuj repozytorium na [vercel.com](https://vercel.com/new).
2. Ustaw wszystkie zmienne środowiskowe z `.env.local.example` w ustawieniach
   projektu (Production + Preview).
3. Wdróż — Next.js wykryje konfigurację automatycznie.

## Struktura projektu

```
src/
├── app/                # routing App Router (strona główna, sklep, koszyk, zamówienie, admin)
├── components/         # komponenty UI (layout, produkt, koszyk, checkout, admin)
├── context/             # CartContext (koszyk w localStorage)
├── lib/                 # klienci Supabase, logika dostawy, EmailJS, walidacja, dane
└── types/               # typy bazy danych (Database, Product, Order, ...)
supabase/
├── schema.sql           # tabele, RLS, trigger numeracji zamówień, bucket Storage
└── seed.sql              # startowe kategorie produktów
```
