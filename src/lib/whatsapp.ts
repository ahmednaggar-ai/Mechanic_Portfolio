/** Build https://wa.me/... for Egypt-style numbers (e.g. 01xxxxxxxxx → 201xxxxxxxxx). */
export function buildWhatsAppUrl(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (!digits) return "https://wa.me/";
  const normalized = digits.startsWith("0")
    ? `20${digits.slice(1)}`
    : digits.startsWith("20")
      ? digits
      : `20${digits}`;
  return `https://wa.me/${normalized}`;
}
