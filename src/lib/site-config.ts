export const SITE_CONFIG = {
  name: "Open IT Solutions",
  tagline: "ENTERPRISE SOFTWARE & POS",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://openitsolutions.in",
  email: "contact@openitsolutions.in",
  phone: "+91-9212142645",
  phoneHref: "tel:+919212142645",
  whatsappBase: "https://wa.me/919212142645",
  operatingHours: "Mon - Sat • 9:00 AM - 8:00 PM IST",
  location: "New Delhi, India",
  pdfProfilePath: "/assets/docs/OpenITSolutions_Company_Profile.pdf",
} as const;

export const CARD_CONTACT = {
  primaryPhone: "+91-9212142645",
  primaryPhoneRaw: "+919212142645",
  primaryPhoneHref: "tel:+919212142645",
  secondaryPhone: "+91-9319058952",
  secondaryPhoneRaw: "+919319058952",
  secondaryPhoneHref: "tel:+919319058952",
  email: "contact@openitsolutions.in",
  whatsappBase: "https://wa.me/919212142645",
} as const;

export function getWhatsAppUrl(text: string): string {
  return `${SITE_CONFIG.whatsappBase}?text=${encodeURIComponent(text)}`;
}

export function getCardWhatsAppUrl(text: string): string {
  return `${CARD_CONTACT.whatsappBase}?text=${encodeURIComponent(text)}`;
}
