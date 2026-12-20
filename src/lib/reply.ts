/** Digits of a phone number with the country code. Ten digits are an Indian number. */
export function phoneDigits(phone: string | null): string {
  const digits = (phone ?? "").replace(/\D/g, "");
  return digits.length === 10 ? `91${digits}` : digits;
}

/** A WhatsApp chat with a client, with the first sentence written. Null if the number cannot be one. */
export function whatsappReply(phone: string | null, name: string): string | null {
  const number = phoneDigits(phone);
  return number.length >= 11 ? `https://wa.me/${number}?text=${encodeURIComponent(`Hi ${name.trim()}, this is PROFIQUE. Thank you for your brief.`)}` : null;
}
