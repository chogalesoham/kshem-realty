import { BRAND } from '../data/kshemData';

export interface EnquiryFormData {
  name: string;
  phone: string;
  configuration: string;
  preferredTime: string;
  message: string;
}

export interface EnquiryValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof EnquiryFormData, string>>;
}

export function normalizeIndianPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return digits.slice(1);
  }
  return digits;
}

export function validateEnquiry(data: EnquiryFormData): EnquiryValidationResult {
  const errors: Partial<Record<keyof EnquiryFormData, string>> = {};
  const trimmedName = data.name.trim();
  const normalizedPhone = normalizeIndianPhone(data.phone);

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your full name.';
  }

  if (!/^[6-9]\d{9}$/.test(normalizedPhone)) {
    errors.phone = 'Please enter a valid 10-digit Indian mobile number.';
  }

  if (!data.configuration.trim()) {
    errors.configuration = 'Please select your preferred configuration.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildWhatsAppEnquiryUrl(data: EnquiryFormData): string {
  const phone = normalizeIndianPhone(data.phone);
  const lines = [
    `Hello KSHEM REALTY,`,
    `I would like to schedule a site visit / request the price sheet.`,
    ``,
    `Name: ${data.name.trim()}`,
    `Phone: +91 ${phone}`,
    `Preferred Configuration: ${data.configuration}`,
  ];

  if (data.preferredTime.trim()) {
    lines.push(`Preferred Time: ${data.preferredTime.trim()}`);
  }

  if (data.message.trim()) {
    lines.push(`Message: ${data.message.trim()}`);
  }

  const encoded = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${BRAND.whatsappNumber}?text=${encoded}`;
}

export function buildMailtoEnquiryUrl(data: EnquiryFormData): string {
  const subject = encodeURIComponent(
    `Site Visit & Price Sheet Request — ${data.configuration} (${data.name.trim()})`
  );
  const phone = normalizeIndianPhone(data.phone);
  const body = encodeURIComponent(
    [
      `Name: ${data.name.trim()}`,
      `Phone: +91 ${phone}`,
      `Preferred Configuration: ${data.configuration}`,
      data.preferredTime ? `Preferred Visit Time: ${data.preferredTime}` : '',
      data.message ? `Message: ${data.message.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n')
  );
  return `mailto:${BRAND.email}?subject=${subject}&body=${body}`;
}

export function buildQuickWhatsAppUrl(topic?: string): string {
  const text = topic
    ? `Hello KSHEM REALTY, I would like to enquire about ${topic}.`
    : `Hello KSHEM REALTY, I would like to schedule a site visit and request project details.`;
  return `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

/**
 * Checks whether a string contains forbidden pricing disclosures
 * (rupee symbols, flat prices, starting prices, or per-sq-ft rates).
 */
export function containsPricingFigure(text: string): boolean {
  const pricePattern = /(₹|\bRs\.?\s*\d|\bINR\s*\d|\b\d+\s*(?:lakhs?|lacs?|crores?|cr)\b|per\s*sq\.?\s*ft|\bstarting\s+(?:at|from|price)\b)/i;
  return pricePattern.test(text);
}
