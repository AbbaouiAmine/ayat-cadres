// Site settings. Replace the sample values before publishing.

// WhatsApp number in international format, digits only (no +, no spaces).
// Sample number: replace it with the real one.
export const WHATSAPP_NUMBER = '212600000000';

// Language shown on the first visit (the visitor's choice is then remembered).
export const DEFAULT_LANG = 'ar';

// Set to false once the name, number and prices are the real ones.
export const SHOW_SAMPLE_NOTICE = true;

export const whatsappLink = (text) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
