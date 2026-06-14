export function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export function isValidPhone(value: string): boolean {
  return /^[0-9+\s-]{7,15}$/.test(value.trim());
}

export function isNonEmpty(value: string): boolean {
  return value.trim().length > 0;
}

export function isValidPostalCode(value: string): boolean {
  return /^[0-9]{2}-[0-9]{3}$/.test(value.trim());
}
