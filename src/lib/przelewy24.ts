/**
 * Placeholder integracji Przelewy24 (https://docs.przelewy24.pl/).
 *
 * Płatności online NIE są jeszcze wdrożone - zamówienia powstają ze
 * statusem payment_status = "pending" i są opłacane poza systemem
 * (np. przy odbiorze / przelewem tradycyjnym). Ten moduł przygotowuje
 * tylko strukturę pod późniejszą integrację z REST API Przelewy24
 * (rejestracja transakcji -> przekierowanie -> webhook z potwierdzeniem).
 *
 * Wymagane zmienne środowiskowe (server-side, bez prefiksu NEXT_PUBLIC):
 * - P24_MERCHANT_ID
 * - P24_API_KEY
 * - P24_CRC
 */

export interface InitiatePaymentParams {
  orderId: string;
  orderNumber: string;
  /** Kwota w PLN, np. 129.99 */
  amount: number;
  customerEmail: string;
  description: string;
  /** Adres, na który Przelewy24 przekieruje klienta po płatności */
  returnUrl: string;
}

export interface InitiatePaymentResult {
  /** Adres, na który należy przekierować klienta do dokończenia płatności */
  redirectUrl: string;
  token: string;
}

const MERCHANT_ID = process.env.P24_MERCHANT_ID;
const API_KEY = process.env.P24_API_KEY;
const CRC = process.env.P24_CRC;

export function isPrzelewy24Configured(): boolean {
  return Boolean(MERCHANT_ID && API_KEY && CRC);
}

/**
 * TODO: zaimplementować rejestrację transakcji w Przelewy24 (POST /api/v1/transaction/register)
 * i zwrócić adres przekierowania do płatności. Nie wywoływane jeszcze w checkoucie.
 */
export async function initiatePayment(
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  params: InitiatePaymentParams
): Promise<InitiatePaymentResult> {
  if (!isPrzelewy24Configured()) {
    throw new Error(
      "Przelewy24 nie jest jeszcze skonfigurowany (brak P24_API_KEY / P24_CRC)."
    );
  }

  throw new Error("initiatePayment() nie jest jeszcze zaimplementowane.");
}
