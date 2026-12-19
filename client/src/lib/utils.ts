export function sanitizePhoneForLink(phone: string): string {
  return phone.replace(/[^\d+]/g, '');
}

export function buildWhatsAppUrl(whatsappNumber: string, text: string): string {
  const digits = whatsappNumber.replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

export function formatCsvCell(value: string | number | undefined | null): string {
  const str = String(value ?? '');
  return `"${str.replace(/"/g, '""')}"`;
}
