// ============================================================================
// CLIENT OWNER CONTACT CONFIGURATION
// Replace these placeholders with your client's real details before launch.
// For WhatsApp number, enter digits only with country code (e.g. '919876543210').
// Leave empty ('') while testing so WhatsApp opens with a shareable pre-filled message.
// ============================================================================

export const OWNER_CONFIG = {
  brandName: 'Discover Tamil Nadu',
  tagline: 'India Heritage & Curated Journeys',
  whatsappNumberDigits: '', // e.g. '919876543210'
  displayPhone: '+91 ____-______',
  displayWhatsApp: '+91 ____-______',
  email: 'enquiries@yourdomain.com',
  address: '[Office Address], Tamil Nadu, India',
  hours: 'Mon – Sun, 07:00 – 21:00 IST (GMT+5:30)',
};

export function buildWhatsAppUrl(message: string): string {
  const digits = OWNER_CONFIG.whatsappNumberDigits.replace(/\D/g, '');
  const encoded = encodeURIComponent(message);
  if (digits.length >= 10) {
    return `https://wa.me/${digits}?text=${encoded}`;
  }
  // Safe fallback when owner number placeholder isn't filled yet
  return `https://api.whatsapp.com/send?text=${encoded}`;
}
